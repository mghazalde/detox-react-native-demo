const { device, element, by, expect } = require('detox');

const logIn = async (user = 'demo@example.com', pass = 'Secret123') => {
  if (user) await element(by.id('usernameInput')).typeText(user);
  if (pass) await element(by.id('passwordInput')).typeText(pass);
  await element(by.id('loginButton')).tap();
};

describe('Shop demo', () => {
  beforeEach(async () => {
    await device.launchApp({ newInstance: true, delete: true });
  });

  describe('Login', () => {
    it('TC01 login screen shows all controls', async () => {
      await expect(element(by.id('usernameInput'))).toBeVisible();
      await expect(element(by.id('passwordInput'))).toBeVisible();
      await expect(element(by.id('loginButton'))).toBeVisible();
    });

    it('TC02 empty username shows an error', async () => {
      await logIn('', 'Secret123');
      await expect(element(by.id('errorLabel'))).toHaveText('Username is required');
    });

    it('TC03 empty password shows an error', async () => {
      await logIn('demo@example.com', '');
      await expect(element(by.id('errorLabel'))).toHaveText('Password is required');
    });

    it('TC04 wrong password shows an error', async () => {
      await logIn('demo@example.com', 'wrong');
      await expect(element(by.id('errorLabel'))).toHaveText('Invalid credentials');
    });

    it('TC05 valid login shows the catalog', async () => {
      await logIn();
      await expect(element(by.id('catalogTitle'))).toBeVisible();
      await expect(element(by.id('add_backpack'))).toBeVisible();
    });
  });

  describe('Cart and checkout', () => {
    beforeEach(async () => {
      await logIn();
      await expect(element(by.id('catalogTitle'))).toBeVisible();
    });

    it('TC06 adding products updates the cart count', async () => {
      await expect(element(by.text('Cart (0)'))).toBeVisible();
      await element(by.id('add_backpack')).tap();
      await element(by.id('add_tshirt')).tap();
      await expect(element(by.text('Cart (2)'))).toBeVisible();
    });

    it('TC07 cart shows items and total', async () => {
      await element(by.id('add_backpack')).tap();
      await element(by.id('add_bikelight')).tap();
      await element(by.id('cartButton')).tap();
      await expect(element(by.id('cartItem_0'))).toHaveText('Backpack');
      await expect(element(by.id('cartItem_1'))).toHaveText('Bike Light');
      await expect(element(by.id('totalLabel'))).toHaveText('Total: $39.98');
    });

    it('TC08 checkout confirms the order and empties the cart', async () => {
      await element(by.id('add_tshirt')).tap();
      await element(by.id('cartButton')).tap();
      await element(by.id('checkoutButton')).tap();
      await expect(element(by.id('orderConfirmation'))).toBeVisible();
      await element(by.id('continueButton')).tap();
      await expect(element(by.text('Cart (0)'))).toBeVisible();
    });

    it('TC09 logout returns to the login screen', async () => {
      await element(by.id('logoutButton')).tap();
      await expect(element(by.id('loginButton'))).toBeVisible();
    });
  });
});
