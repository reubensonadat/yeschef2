👨‍🍳 YesChef Fast Food Website Setup Guide

This guide provides a complete, modern, and downloadable web application for your fast food restaurant. It will help you set it up and customize it to your needs, even if you have never coded before.

1. What is This Project?

This is a Progressive Web App (PWA) built with React. In simple terms:

Professional Website: It's a modern website that works perfectly on desktop and mobile phones.

Ordering System: Customers can browse your menu, add items to a cart, and place orders.

Installable App: It can be "installed" on a phone like a real app from the app store, without going through an app store.

Persistent Cart: It saves the customer's cart, so if they refresh the page or leave and come back, their items are still there.

Key Features

Feature

Description

Responsive Design

Looks great on all devices (phones, tablets, computers).

Persistent Cart

Customer's cart items are saved in their browser.

Installable (PWA)

Customers can add it to their phone's home screen for easy access.

Easy to Customize

You can change the menu, prices, contact info, and colors without touching any complex code.

Smart Checkout

Integrates with payments and sends orders directly to WhatsApp.

yeschef-fast-food/
├── public/
│   ├── images/
│   │   ├── ricewith1pcchicken.jpg
│   │   ├── ricewith2pcchicken.jpg
│   │   ├── ricewithgizzard.jpg
│   │   ├── allinone.jpg
│   │   ├── executivepack.jpg
│   │   ├── kenkeywith2pcpreparedchicken.jpg
│   │   ├── kenkeywithgizzard.jpg
│   │   ├── Whisk_b2e04402fc.jpg
│   │   ├── yamwith6wings.jpg
│   │   ├── Back to School Promotion__Available from 25th August to 25th September.__Call for delivery or pick up at Labone Junction Branch.__057 - 608 - 6006(JPG).jpg
│   │   ├── about-chef.jpg         // Placeholder for the About page
│   │   └── about-team.jpg         // Placeholder for the About page
│   ├── favicon.ico
│   ├── logo.png                   // Your main restaurant logo
│   ├── manifest.json              // PWA configuration file
│   └── service-worker.js          // PWA offline functionality file
│
├── src/
│   ├── components/
│   │   ├── cart/
│   │   │   ├── CartButton.jsx
│   │   │   ├── CartItem.jsx
│   │   │   └── CartModal.jsx
│   │   ├── checkout/
│   │   │   ├── CheckoutForm.jsx
│   │   │   ├── LocationSelector.jsx
│   │   │   └── PaymentButton.jsx
│   │   ├── common/
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── InstallPrompt.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── MobileNav.jsx
│   │   └── menu/
│   │       ├── CategoryFilter.jsx
│   │       ├── MenuItemCard.jsx
│   │       ├── MenuItemModal.jsx
│   │       └── SearchBar.jsx
│   │
│   ├── context/
│   │   └── CartContext.jsx
│   │
│   ├── data/
│   │   └── menuItems.js           // <-- EASIEST FILE TO EDIT FOR YOUR MENU
│   │
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Home.jsx
│   │   ├── Menu.jsx
│   │   └── Profile.jsx
│   │
│   ├── styles/
│   │   └── globals.css
│   │
│   ├── utils/
│   │   └── constants.js           // <-- EASIEST FILE TO EDIT FOR CONTACT INFO
│   │
│   ├── App.jsx                    // Main application component
│   └── main.jsx                   // Entry point of the React application
│
├── .env                           // Environment variables (e.g., Paystack key)
├── .gitignore                    // Tells Git which files to ignore
├── index.html                     // Main HTML file
├── package.json                   // Lists project dependencies and scripts
├── postcss.config.js              // Configuration for PostCSS (used with Tailwind)
├── README.md                      // The instruction guide for you
├── tailwind.config.js             // Configuration for Tailwind CSS (colors, fonts)
└── vite.config.js                 // Configuration for the Vite build tool

Quick Guide to the Folders:
public/: Contains static assets that are served directly to the user's browser. This is where your images, logo, and PWA files (manifest.json, service-worker.js) live.
src/: This is the heart of your application. It contains all the React code.
components/: Reusable building blocks for your site (e.g., a header, a footer, a menu item card). They are organized by feature (cart, checkout, common, menu).
context/: Manages global state, like the shopping cart, which needs to be accessed by many different components.
data/: Contains your menu data. This is the most important file for you to edit.
pages/: The main views of your website (Home, Menu, About, etc.).
styles/: Global CSS styles.
utils/: Utility functions and constants, like your contact information. This is the second most important file for you to edit.
Root Files (.env, package.json, etc.): These are configuration files for the entire project. You usually only need to edit .env for your Paystack key. The others are set up for you.

2. Getting Your Project Ready

Before you can make changes, you need to have the project on your computer and have the necessary tools installed.

2.1. Install Node.js

This project runs on something called Node.js. Think of it as the engine that makes your website work.

Go to the official Node.js website: https://nodejs.org/

Click the download button for the LTS version (this is the most stable one).

Run the installer you just downloaded. You can click "Next" through all the steps; it's very straightforward.

2.2. Install the Project Files

Make sure you have the project folder (yeschef-fast-food) on your computer.

Open a terminal or command prompt:

On Windows: Press the Windows Key, type cmd, and press Enter.

On Mac: Press Cmd + Space, type Terminal, and press Enter.

Navigate to your project folder using the cd command. For example, if your folder is on your Desktop:

cd Desktop/yeschef-fast-food


Now, install all the necessary packages with this command:

npm install


This might take a minute or two, as it downloads all the building blocks for your website.

2.3. Run Your Website Locally

To see your website immediately, run this command in the same terminal:

npm run dev


The terminal will show you a local address, usually http://localhost:5173/. Open this address in your web browser to see your live website.

3. The Most Important Part - Customizing Your Website

This is where you'll make the website your own. You will be editing files inside the src and public folders. We recommend using Visual Studio Code, which is free and easy to use.

3.1. How to Change Menu Items, Prices, and Categories

This is the easiest and most important change you'll make.

Open the file: src/data/menuItems.js

You will see a list of your food items. Each item looks like this:

{
  id: 'rice-1', // A unique ID for the item. Never have two items with the same ID.
  title: "Rice + 1pc Chicken", // The name of the food item
  price: 55, // The price (e.g., in Ghana Cedis)
  category: "Rice", // The category it belongs to (e.g., Rice, Kenkey, Chips)
  description: "Signature Jollof or Fried Rice served with grilled chicken thigh & shito.", // A short description
  image: "/images/ricewith1pcchicken.jpg" // The path to the image file
}


To add a new menu item:

Simply copy and paste an existing item block and change the details.

Example: Adding a new "Burger" item
Find the last } in the list, add a comma , after it, and then paste this:

// --- Burger Category ---
{
  id: 'burger-1',
  title: "Classic Beef Burger",
  price: 40,
  category: "Burgers",
  description: "Juicy beef patty with lettuce, tomato, and our special sauce.",
  image: "/images/beefburger.jpg"
},


Important: Make sure you have an image named beefburger.jpg inside the public/images/ folder.

To remove a menu item:

Find the item you want to remove (from its { to its }) and delete it. Make sure to remove the comma , after the item if it's not the last one.

To change a price or name:

Simply find the item and change the title or price value.

3.2. How to Change the App Logo, Name, and Colors

Changing the Logo

Find your logo file in the public folder. It's named logo.png.

Replace it with your own logo. Important: Make sure your new logo file is also named logo.png and is in the same folder.

Changing the Restaurant Name

The name "YesChef Fast Food" is stored in one central file:

Open src/utils/constants.js.

Find this line:

export const BRAND_NAME = "YesChef Fast Food";


Change "YesChef Fast Food" to your restaurant's name.

Changing the Downloadable App's Details

When a user installs your app, they see a name and icon. This is controlled by the manifest.json file in the public folder.

Open public/manifest.json.

Change "name" and "short_name" to your restaurant's name:

"name": "Your Restaurant Name",
"short_name": "YourRestaurant",


Changing the Website's Colors

The colors are defined in one central place, making it easy to change the whole look of the site.

Open tailwind.config.js.

Find the theme.extend.colors section:

theme: {
  extend: {
    colors: {
      primary: '#E30613',   // This is your main red color
      secondary: '#FFC000', // This is your yellow color
      dark: '#0F172A',      // This is your dark text color
      light: '#F8FAFC',     // This is your background color
    },
    // ...
  }
}


Change the color codes (e.g., #E30613) to whatever colors you want. You can use an online color picker to find the right codes.

3.3. How to Change Contact Information, Address, and Social Media

All your business information is stored in one file for easy updating.

Open src/utils/constants.js.

You will see sections for phone numbers, email, locations, and social media links.

Simply update the values inside the quotation marks.

Example: Changing the main phone number

export const PHONE_NUMBERS = {
  main: "055 123 4567", // Change this number
  whatsapp: "+233551234567" // Change this number (include country code)
};


4. Putting Your Website Online (Deployment)

Once you're happy with your changes, you'll want to put it on the internet so everyone can see it. The easiest way to do this is with a service like Vercel or Netlify.

Here's a simple overview using Vercel:

Go to https://vercel.com/ and sign up for a free account.

Connect your GitHub account to Vercel (you might need to create a GitHub account first, which is also free).

Upload your project files to a new repository on GitHub.

In Vercel, click "New Project" and import your GitHub repository.

Vercel will automatically detect that it's a React project and build it for you.

In a few minutes, your website will be live on the internet with a free .vercel.app address! You can then buy a custom domain name (like www.yeschef.com) and connect it to your Vercel project.

5. Need More Help?

If you get stuck or something doesn't work, the best thing to do is:

Read the error message carefully. It often gives you a clue.

Double-check your code. Make sure you haven't accidentally deleted a comma, bracket, or quotation mark (the most common issue!).

Search online. A simple search for the error message will often lead you to a solution.

This project is designed to be as simple as possible to manage. Once you've done it a few times, updating your menu or changing a price will only take a few seconds. Good luck with your new website!