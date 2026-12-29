export const testData={

    URLs:                                                       //all these are objects which can be used in test cases to get the urls of different pages
    {
        InventoryPage: '/inventory.html',
        CartPage: '/cart.html',
    },
    
    checkout:                                                   // this is example  of nested object which can be used in test cases to get the data of different pages
    {

    valid: 
    {
      firstName: 'Aarav',
      lastName: 'Sharma',
      postalCode: '160055',
    } ,

    missingPostal: 
    {
      firstName: 'Aarav',
      lastName: 'Sharma',
      postalCode: '',
    } 

  },

  products: 
  {
    backpack: 'Sauce Labs Backpack',
    bikeLight: 'Sauce Labs Bike Light',
    boltTShirt: 'Sauce Labs Bolt T-Shirt',
  },

  errorBanner: 
  {
    invalidlogin: 'Epic sadface: Username and password do not match any user in this service',
    blanklogin: 'Epic sadface: Username is required',
    
  }

}

