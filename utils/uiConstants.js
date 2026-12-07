module.exports = {
    urls: {
        base: 'https://www.saucedemo.com',
        inventoryPattern: /inventory/,
        checkoutInfoPattern: /checkout-step-one/
    },
    labels: {
        productsTitle: 'Products',
        cartTitle: 'Your Cart',
        cartQuantityHeader: 'QTY',
        cartDescriptionHeader: 'Description',
        continueShopping: 'Continue Shopping',
        checkout: 'Checkout',
        checkoutInfoTitle: 'Checkout: Your Information',
        addToCart: 'Add to cart',
        removeFromCart: 'Remove'
    },
    loginPage: {
        logo: 'Swag Labs',
        usernamePlaceholder: 'Username',
        usernameLabel: 'Username',
        passwordPlaceholder: 'Password',
        passwordLabel: 'Password',
        credentialsHeading: 'Accepted usernames are:',
        passwordHeading: 'Password for all users:'
    },
    loginErrors: {
        usernameRequired: 'Epic sadface: Username is required',
        passwordRequired: 'Epic sadface: Password is required',
        invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
        lockedOut: 'Epic sadface: Sorry, this user has been locked out.'
    },
    colors: {
        loginButtonText: 'rgb(19, 35, 34)',
        loginButtonBackground: 'rgb(61, 220, 145)',
        loginInputText: 'rgb(72, 76, 85)',
        loginInputBackground: 'rgb(255, 255, 255)',
        invalidInputBorder: 'rgb(226, 35, 26)',
        errorText: 'rgb(255, 255, 255)',
        errorBackground: 'rgb(226, 35, 26)',
        cartButtonBackground: 'rgb(255, 255, 255)',
        addToCartText: 'rgb(19, 35, 34)',
        removeFromCartText: 'rgb(226, 35, 26)',
        continueShoppingText: 'rgb(19, 35, 34)',
        continueShoppingBackground: 'rgb(255, 255, 255)',
        checkoutText: 'rgb(19, 35, 34)',
        checkoutBackground: 'rgb(61, 220, 145)'
    },
    roles: {
        button: 'button'
    },
    sortOptions: {
        priceLowToHigh: 'lohi'
    },
    expected: {
        inventoryItemCount: 6,
        cartItem: {
            quantity: '1',
            name: 'Sauce Labs Backpack',
            description: 'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
            price: '$29.99'
        }
    }
};
