# Quick Start

This repository contains the source code for building a publicly accessible portfolio profile website.
The technologies used in this repository are Node.js, Express, Tailwind, and EJS.

## Proses Pengembangan 

### Clone Repository

The first step is to clone the repository locally.

```git
$ git clone https://github.com/ahmadkagendra/FP-GDGoC-WebDev.git
```

### Installation

After that, install the required NPM packages using the following command:

- Local Development Installation :
  
```git
$ npm i --save-dev
```

- Global Installation

```git
$ npm i
```

### Development Proccess

Once the package installation is complete, the first step in the development process is to start the local server. The command to start the development process can be found in the `package.json` file, or you can use the following command:

- #### Running Local Server via Node :

```git
$ node index.mjs 
```
- #### Running Local Server via Nodemon `Recommend` :

```git
$ npm run nodemon-dev
```

### Tailwind Development

To carry out the stylesheet development process, you can use the following command:

```git
$ npm run tailwind-dev
```

## Maintenance Brief

- ### Changing The NPM Command

Open the `package.json` file and look at the following section:

``` json
 "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "nodemon-dev": "nodemon index.mjs",
    "tailwind-dev": "npx tailwindcss -i ./src/style/input.css -o ./src/style/output.css --watch"
  },
```

By default, the command script is as shown above.

- ### Express Configuration

Open the `index.mjs` file and look at the middleware script for changging express view engine : 

```js
app.set('view engine' , 'ejs');
```

For more configuration like static file you can follow this script : 

```js
app.set('views' , `${relativePath}/src/pages`);
app.use(express.static(srcPath , optionStatic));
```

- ### Tailwind Private Style

Tailwind itself is a CSS framework that generally consists of several layers, which can be seen in the `src/style/input.css` file as follows:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

To add your own styles, you can add them to the component layer as follows:

```css
@layer components {
// Private style
}
```

- ### Animation
For this portfolio website, I use a custom mini-library located in the `src/script/animation.js` file. This script includes utilities such as a minified element selector. It also features animation functions that trigger animations when the user scrolls into specific sections. Here is an example of how to use it: 

```js
const homeSection = $('#home')
const callbackReveal = function () {
  //Your Script
}
const callbackHide = function () {
  //Your Script
}
homeSection.animationGroup(callbackReveal, callbackHide)
```

The code above includes the `callbackReveal` function, which executes when the client is in the home section, and the `callbackHide` function, which executes when the client is not in the home section.

For more documentation you can visit this doumentation :
- Tailwind V3 : https://v3.tailwindcss.com/
- Express V5 : https://expressjs.com/en/5x/starter/installing/
- Node Js : https://nodejs.org/en

Also you can contact me at LinkedIn : https://www.linkedin.com/in/ahmad-kagendra/
