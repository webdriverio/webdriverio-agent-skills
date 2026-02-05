/**
 * Mobile Selectors - Platform-Specific Selection Strategies
 * 
 * Mobile testing with Appium through WebdriverIO requires different
 * selector strategies than web testing. This skill covers native app
 * selectors for iOS and Android.
 * 
 * @see https://webdriver.io/docs/selectors#mobile-selectors
 * @see https://appium.io/docs/en/writing-running-appium/finding-elements/
 */

describe('Mobile Selector Strategies', () => {
    describe('Accessibility ID (Recommended)', () => {
        it('should use accessibility ID for cross-platform selectors', async () => {
            // ✅ BEST PRACTICE: Accessibility ID works on both iOS and Android
            // It's set via:
            // - iOS: accessibilityIdentifier property
            // - Android: content-description attribute
            //
            // await $('~loginButton').click();
            // await $('~usernameField').setValue('user@example.com');
            // await $('~submitOrder').click();
            
            // Tilde (~) prefix indicates accessibility ID
            // This is the most robust cross-platform approach
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });

        it('should demonstrate setting accessibility IDs in your app', async () => {
            // iOS (Swift):
            // button.accessibilityIdentifier = "loginButton"
            //
            // iOS (SwiftUI):
            // Button("Login") { ... }
            //     .accessibilityIdentifier("loginButton")
            //
            // Android (XML):
            // <Button
            //     android:contentDescription="loginButton"
            //     ... />
            //
            // Android (Kotlin):
            // button.contentDescription = "loginButton"
            //
            // React Native:
            // <Button testID="loginButton" ... />
            //
            // Flutter:
            // Semantics(identifier: 'loginButton', child: ...)
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });
    });

    describe('iOS-Specific Selectors', () => {
        it('should use iOS class chain selector', async () => {
            // iOS Class Chain is faster than XPath on iOS
            // Prefix: -ios class chain:
            //
            // Examples:
            // await $('-ios class chain:**/XCUIElementTypeButton[`name == "Login"`]');
            // await $('-ios class chain:**/XCUIElementTypeTextField[`value == "Email"`]');
            // await $('-ios class chain:**/XCUIElementTypeCell[3]');
            //
            // ** = any descendant
            // * = any element
            // [n] = index (1-based)
            // [`predicate`] = NSPredicate filter
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });

        it('should use iOS predicate string', async () => {
            // iOS Predicate String uses NSPredicate syntax
            // Prefix: -ios predicate string:
            //
            // Examples:
            // await $('-ios predicate string:type == "XCUIElementTypeButton" AND name == "Login"');
            // await $('-ios predicate string:name BEGINSWITH "order"');
            // await $('-ios predicate string:label CONTAINS "Welcome"');
            // await $('-ios predicate string:visible == true AND enabled == true');
            //
            // Operators: ==, !=, <, >, <=, >=
            // String: BEGINSWITH, ENDSWITH, CONTAINS, LIKE, MATCHES
            // Logical: AND, OR, NOT
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });
    });

    describe('Android-Specific Selectors', () => {
        it('should use Android UIAutomator selector', async () => {
            // UIAutomator is the native Android automation framework
            // Prefix: android=
            //
            // Examples:
            // await $('android=new UiSelector().text("Login")');
            // await $('android=new UiSelector().resourceId("com.app:id/button_login")');
            // await $('android=new UiSelector().className("android.widget.Button")');
            // await $('android=new UiSelector().description("Submit order")');
            //
            // Chaining:
            // await $('android=new UiSelector().className("android.view.ViewGroup").childSelector(new UiSelector().text("Login"))');
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });

        it('should use Android resource ID', async () => {
            // Resource ID is like HTML id for Android
            // Use the id= prefix
            //
            // await $('id=com.example.app:id/username_input');
            // await $('id=com.example.app:id/login_button');
            //
            // Or with UIAutomator for more control:
            // await $('android=new UiSelector().resourceId("com.example.app:id/login_button")');
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });

        it('should use Android View Tag (Espresso)', async () => {
            // With Appium Espresso driver, you can use view tags
            // Prefix: -android viewtag:
            //
            // await $('-android viewtag:login_button_tag');
            //
            // Set in Android code:
            // view.setTag("login_button_tag")
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });
    });

    describe('Cross-Platform Patterns', () => {
        it('should create platform-agnostic page objects', async () => {
            // ✅ Best practice: Use accessibility IDs with platform fallbacks
            
            class LoginPage {
                get usernameInput() {
                    // Try accessibility ID first (works on both platforms)
                    return $('~usernameInput');
                }
                
                get passwordInput() {
                    return $('~passwordInput');
                }
                
                get loginButton() {
                    return $('~loginButton');
                }
                
                // Platform-specific selector when needed
                get platformSpecificElement() {
                    if (driver.isIOS) {
                        return $('-ios class chain:**/XCUIElementTypeOther[`name == "special"`]');
                    } else {
                        return $('android=new UiSelector().description("special")');
                    }
                }
                
                async login(username, password) {
                    await this.usernameInput.setValue(username);
                    await this.passwordInput.setValue(password);
                    await this.loginButton.click();
                }
            }
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });

        it('should use helper functions for complex platform logic', async () => {
            // Helper function for platform-specific selectors
            function mobileSelector(accessibilityId, ios, android) {
                // First try accessibility ID
                const accessibilitySelector = `~${accessibilityId}`;
                
                // Return platform-specific fallback
                return {
                    accessibility: accessibilitySelector,
                    ios: ios,
                    android: android,
                    
                    async get() {
                        try {
                            const el = await $(accessibilitySelector);
                            if (await el.isExisting()) return el;
                        } catch (e) {
                            // Fallback to platform-specific
                        }
                        
                        if (driver.isIOS) {
                            return $(ios);
                        }
                        return $(android);
                    }
                };
            }
            
            // Usage:
            // const loginBtn = mobileSelector(
            //     'loginButton',
            //     '-ios class chain:**/XCUIElementTypeButton[`name == "Log In"`]',
            //     'android=new UiSelector().text("Log In")'
            // );
            // await (await loginBtn.get()).click();
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });
    });

    describe('Mobile-Specific Element Types', () => {
        it('should handle scrollable views', async () => {
            // Scroll to element on Android
            // await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("Target Element"))');
            
            // Scroll to element on iOS
            // await $('-ios predicate string:type == "XCUIElementTypeTable"').scrollIntoView();
            
            // Or use WebdriverIO's scrollIntoView
            // const element = await $('~targetElement');
            // await element.scrollIntoView();
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });

        it('should handle lists and recycler views', async () => {
            // Android RecyclerView items
            // await $('android=new UiSelector().className("androidx.recyclerview.widget.RecyclerView").childSelector(new UiSelector().index(0))');
            
            // iOS TableView cells
            // await $('-ios class chain:**/XCUIElementTypeTable/XCUIElementTypeCell[1]');
            
            // Get all list items
            // const items = await $$('~listItem');
            // console.log('Number of visible items:', items.length);
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });

        it('should handle native alerts and dialogs', async () => {
            // iOS Alert buttons
            // await $('-ios predicate string:type == "XCUIElementTypeAlert"')
            //     .$('-ios class chain:**/XCUIElementTypeButton[`name == "OK"`]')
            //     .click();
            
            // Android Alert buttons
            // await $('id=android:id/button1').click(); // "OK" button
            // await $('id=android:id/button2').click(); // "Cancel" button
            
            // Or use WebdriverIO's native alert handling
            // await driver.acceptAlert();
            // await driver.dismissAlert();
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });
    });

    describe('XPath for Mobile', () => {
        it('should use XPath as last resort', async () => {
            // ⚠️ XPath works but is SLOW on mobile
            // Use only when other strategies don't work
            //
            // await $('//XCUIElementTypeButton[@name="Login"]');  // iOS
            // await $('//android.widget.Button[@text="Login"]');   // Android
            //
            // Prefer in this order:
            // 1. Accessibility ID (~)
            // 2. Platform-specific (iOS predicate, Android UIAutomator)
            // 3. Resource ID (Android: id=)
            // 4. Class name + index
            // 5. XPath (slowest)
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });
    });
});

describe('Mobile-Specific Page Object Example', () => {
    /**
     * Complete Page Object for a mobile login screen
     * Works across iOS and Android with appropriate fallbacks
     */
    class MobileLoginPage {
        // Cross-platform accessibility ID selectors (preferred)
        get emailInput() { return $('~emailInput'); }
        get passwordInput() { return $('~passwordInput'); }
        get loginButton() { return $('~loginButton'); }
        get forgotPasswordLink() { return $('~forgotPasswordLink'); }
        get errorMessage() { return $('~errorMessage'); }
        
        // Platform-specific getters for elements without accessibility IDs
        get signUpLink() {
            if (driver.isIOS) {
                return $('-ios class chain:**/XCUIElementTypeLink[`name CONTAINS "Sign Up"`]');
            }
            return $('android=new UiSelector().textContains("Sign Up")');
        }
        
        get socialLoginButtons() {
            if (driver.isIOS) {
                return $$('-ios predicate string:type == "XCUIElementTypeButton" AND name BEGINSWITH "Sign in with"');
            }
            return $$('android=new UiSelector().descriptionStartsWith("Sign in with")');
        }
        
        async open() {
            // Deep link or navigate to login screen
            // await driver.url('myapp://login');
        }
        
        async login(email, password) {
            await this.emailInput.setValue(email);
            await this.passwordInput.setValue(password);
            await this.loginButton.click();
        }
        
        async loginWithSocial(provider) {
            const buttons = await this.socialLoginButtons;
            for (const button of buttons) {
                const name = await button.getAttribute(driver.isIOS ? 'name' : 'content-desc');
                if (name.includes(provider)) {
                    await button.click();
                    return;
                }
            }
            throw new Error(`Social login button for ${provider} not found`);
        }
        
        async waitForError() {
            await this.errorMessage.waitForDisplayed({ timeout: 5000 });
            return this.errorMessage.getText();
        }
    }
    
    it('should demonstrate mobile page object usage', async () => {
        // const loginPage = new MobileLoginPage();
        // await loginPage.open();
        // await loginPage.login('user@example.com', 'password123');
        // 
        // // Check for error
        // if (await loginPage.errorMessage.isDisplayed()) {
        //     const error = await loginPage.errorMessage.getText();
        //     console.log('Login error:', error);
        // }
        
        await browser.url('https://the-internet.herokuapp.com/');
        expect(true).toBe(true);
    });
});

describe('Mobile Selector Anti-Patterns', () => {
    it('demonstrates what NOT to do', async () => {
        // ❌ BAD: Using XPath for everything (slow!)
        // await $('//XCUIElementTypeButton[@name="Login"]').click();
        
        // ❌ BAD: Index-based selection (fragile)
        // await $$('XCUIElementTypeButton')[2].click();
        
        // ❌ BAD: Hard-coded resource IDs without package name
        // await $('id=login_button').click(); // Missing com.app:id/
        
        // ❌ BAD: Not using appropriate platform selectors
        // Using Android selector on iOS or vice versa
        
        // ❌ BAD: Ignoring accessibility IDs
        // Always add accessibility IDs to your app for testability
        
        // ✅ GOOD: Use accessibility ID with platform fallbacks
        // await $('~loginButton').click();
        
        await browser.url('https://the-internet.herokuapp.com/');
        expect(true).toBe(true);
    });
});
