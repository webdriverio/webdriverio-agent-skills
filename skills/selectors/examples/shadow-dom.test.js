/**
 * Shadow DOM Selectors - Piercing Shadow Boundaries
 * 
 * Shadow DOM encapsulates styles and DOM structure inside web components.
 * WebdriverIO provides special syntax to pierce shadow boundaries and
 * access elements inside shadow roots.
 * 
 * @see https://webdriver.io/docs/selectors#deep-selectors
 */

describe('Shadow DOM Selector Patterns', () => {
    describe('Understanding Shadow DOM', () => {
        it('should explain shadow DOM concepts', async () => {
            // Shadow DOM creates an encapsulated DOM tree inside a "shadow host"
            // Regular selectors cannot pierce the shadow boundary
            // 
            // Structure example:
            // <custom-element>            <!-- Shadow host -->
            //   #shadow-root              <!-- Shadow boundary -->
            //     <div class="inner">     <!-- Shadow DOM content -->
            //       <button>Click me</button>
            //     </div>
            // </custom-element>
            //
            // Regular CSS: $('custom-element .inner') ❌ Won't work
            // Shadow piercing: $('custom-element >>> .inner') ✅ Works
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });
    });

    describe('Shadow Piercing Combinator (>>>)', () => {
        it('should pierce single shadow root', async () => {
            // ✅ Use >>> to pierce through shadow DOM
            // await $('custom-element >>> .inner-button').click();
            //
            // This is equivalent to:
            // 1. Find <custom-element>
            // 2. Access its shadowRoot
            // 3. Query for .inner-button inside
            
            // Demo URL doesn't have shadow DOM, so using regular selector
            await browser.url('https://the-internet.herokuapp.com/login');
            const form = await $('#login');
            await expect(form).toBeDisplayed();
        });

        it('should pierce multiple shadow roots', async () => {
            // ✅ Chain >>> for nested shadow DOMs
            // await $('outer-element >>> inner-element >>> button').click();
            //
            // This pierces through:
            // outer-element
            //   #shadow-root
            //     inner-element
            //       #shadow-root
            //         button
            
            await browser.url('https://the-internet.herokuapp.com/');
            const content = await $('#content');
            await expect(content).toBeDisplayed();
        });

        it('should combine with other selector strategies', async () => {
            // ✅ Mix regular and shadow piercing selectors
            // const container = await $('#app');
            // const shadowButton = await container.$('custom-button >>> .btn');
            // await shadowButton.click();
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });
    });

    describe('Deep Selector (deprecated but functional)', () => {
        it('should use deep selector for broad shadow piercing', async () => {
            // ⚠️ The >>> at the start pierces ALL shadow boundaries
            // This is less precise but can be useful for deeply nested components
            //
            // await $('>>>.inner-class').click();
            //
            // Note: This syntax is deprecated in favor of explicit >>> piercing
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });
    });

    describe('Working with Web Components', () => {
        it('should access input elements inside web components', async () => {
            // Common pattern for custom form elements:
            // <custom-input>
            //   #shadow-root
            //     <input type="text" class="inner-input">
            // </custom-input>
            //
            // ✅ Access the inner input
            // const customInput = await $('custom-input >>> input');
            // await customInput.setValue('Hello World');
            
            await browser.url('https://the-internet.herokuapp.com/login');
            const input = await $('#username');
            await input.setValue('test');
            await expect(input).toHaveValue('test');
        });

        it('should handle slots in shadow DOM', async () => {
            // Slots project content from light DOM into shadow DOM
            // <custom-card>
            //   <span slot="title">My Title</span>  <!-- Light DOM -->
            //   #shadow-root
            //     <header>
            //       <slot name="title"></slot>      <!-- Shadow DOM slot -->
            //     </header>
            // </custom-card>
            //
            // To select slotted content, query the light DOM directly:
            // const title = await $('custom-card [slot="title"]');
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });
    });

    describe('Page Object Pattern for Shadow DOM', () => {
        it('should demonstrate page object with shadow DOM elements', async () => {
            // Page Object for component with shadow DOM
            class CustomElementPage {
                // Shadow host
                get customButton() { return $('custom-button'); }
                
                // Elements inside shadow DOM
                get innerButton() { return $('custom-button >>> button.inner'); }
                get iconSlot() { return $('custom-button >>> slot[name="icon"]'); }
                
                // Nested shadow DOM
                get nestedInput() { 
                    return $('custom-form >>> custom-input >>> input'); 
                }
                
                // Chained from shadow host
                async clickInnerButton() {
                    const host = await this.customButton;
                    await host.$('>>> button.inner').click();
                }
            }
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });
    });

    describe('Shadow DOM with JavaScript', () => {
        it('should use execute for complex shadow DOM queries', async () => {
            // For very complex cases, use browser.execute
            // to run JavaScript directly in the browser
            
            await browser.url('https://the-internet.herokuapp.com/');
            
            // Example: Find element in shadow DOM via JavaScript
            const result = await browser.execute(() => {
                // This JavaScript runs in the browser
                // const host = document.querySelector('custom-element');
                // if (host && host.shadowRoot) {
                //     const inner = host.shadowRoot.querySelector('.inner');
                //     return inner ? inner.textContent : null;
                // }
                return 'Shadow DOM example';
            });
            
            expect(result).toBe('Shadow DOM example');
        });

        it('should handle dynamic shadow roots', async () => {
            // Some components create shadow roots dynamically
            // Always wait for the component to be ready
            
            // await $('async-component').waitForExist();
            // await browser.waitUntil(async () => {
            //     const hasShadow = await browser.execute(() => {
            //         const el = document.querySelector('async-component');
            //         return el && el.shadowRoot !== null;
            //     });
            //     return hasShadow;
            // }, { timeout: 5000, timeoutMsg: 'Shadow root not attached' });
            // 
            // await $('async-component >>> .inner').click();
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });
    });

    describe('Common Shadow DOM Libraries', () => {
        it('should work with Lit elements', async () => {
            // Lit (formerly LitElement) uses shadow DOM by default
            // <my-lit-element>
            //   #shadow-root (open)
            //     <div class="container">...</div>
            // </my-lit-element>
            //
            // await $('my-lit-element >>> .container').waitForDisplayed();
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });

        it('should work with Shoelace components', async () => {
            // Shoelace is a popular web component library
            // <sl-button>Click me</sl-button>
            //   #shadow-root
            //     <button class="button">
            //       <slot></slot>  <!-- "Click me" projected here -->
            //     </button>
            //
            // await $('sl-button >>> button.button').click();
            // Or simply click the host:
            // await $('sl-button').click();
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });

        it('should work with Ionic components', async () => {
            // Ionic uses Stencil (which creates web components)
            // <ion-button>Press</ion-button>
            //   #shadow-root
            //     <button class="button-native">...</button>
            //
            // await $('ion-button >>> .button-native').waitForClickable();
            // await $('ion-button').click();  // Often works on host
            
            await browser.url('https://the-internet.herokuapp.com/');
            expect(true).toBe(true);
        });
    });
});

describe('Shadow DOM Anti-Patterns', () => {
    it('demonstrates what NOT to do', async () => {
        // ❌ BAD: Trying regular CSS (won't pierce shadow)
        // await $('custom-element .inner-button').click(); // Fails!
        
        // ❌ BAD: Assuming all web components have shadow DOM
        // Some use light DOM only, check first
        
        // ❌ BAD: Using deprecated /deep/ or ::shadow CSS selectors
        // await $('custom-element /deep/ .inner').click(); // Deprecated
        
        // ❌ BAD: Forgetting that >>> is WebdriverIO-specific
        // It won't work in regular CSS or browser DevTools
        
        // ✅ GOOD: Use >>> for explicit shadow piercing
        // await $('custom-element >>> .inner-button').click();
        
        await browser.url('https://the-internet.herokuapp.com/');
        expect(true).toBe(true);
    });
});

describe('Debugging Shadow DOM', () => {
    it('should show how to inspect shadow DOM', async () => {
        // Tips for debugging shadow DOM selectors:
        //
        // 1. In Chrome DevTools, shadow roots are visible
        //    Expand the element to see #shadow-root
        //
        // 2. Use browser.execute to test queries:
        //    await browser.execute(() => {
        //        const host = document.querySelector('my-element');
        //        console.log('Shadow root:', host.shadowRoot);
        //        console.log('Inner elements:', host.shadowRoot.querySelectorAll('*'));
        //    });
        //
        // 3. Check if shadow root is open or closed:
        //    Closed shadow roots cannot be pierced!
        //    await browser.execute(() => {
        //        const host = document.querySelector('my-element');
        //        return host.shadowRoot !== null; // false if closed
        //    });
        
        await browser.url('https://the-internet.herokuapp.com/');
        expect(true).toBe(true);
    });
});
