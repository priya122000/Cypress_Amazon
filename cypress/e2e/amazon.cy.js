describe('Amazon boAt Headphones Search', () => {

    it('Fetch all boAt headphones below 3000', () => {

        // Visit Amazon
        cy.visit('https://www.amazon.in/')

        // Search for boat headphones
        cy.get('#twotabsearchtextbox')
            .should('be.visible')
            .type('boat headphones')

        cy.get('#nav-search-submit-button').click()

        // Wait for products
        cy.wait(3000)

        // Product containers
        cy.get('[data-component-type="s-search-result"]').each(($el) => {

            // Get product title
            const title = $el.find('h2 span').text()

            // Get price
            const priceText = $el.find('.a-price-whole').first().text()

            // Remove commas and convert to number
            const price = Number(priceText.replace(/,/g, ''))

            // Filter products below 3000
            if (price && price < 3000) {

                cy.log(`Product: ${title}`)
                cy.log(`Price: ₹${price}`)

                console.log(`Product: ${title}`)
                console.log(`Price: ₹${price}`)
                console.log('-------------------')
            }
        })
    })
})