# Website – JA Logistics

This project contains the official website for J.A. Logistics. The website is developed with a focus on modern design, responsive layouts, and a user-friendly experience.

The project is built using Next.js and React, with a component-based structure that makes the code reusable, maintainable, and easy to extend.

## Technologies

The project uses the following technologies:

| Technology                                                            | Purpose                              |
| --------------------------------------------------------------------- | ------------------------------------ |
| [Next.js](https://nextjs.org/)                                        | React framework and routing          |
| [React](https://react.dev/)                                           | Building the user interface          |
| [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) | Main programming language            |
| [Material UI](https://mui.com/)                                       | UI components and styling            |
| CSS                                                                   | Additional styling and customization |
| [Yarn](https://yarnpkg.com/)                                          | Package manager                      |

## Project Structure

The project uses the Next.js App Router, where folders inside the `app` directory define the different pages of the website.

A simplified overview of the project structure:

```text
/
├── app/
│   ├── Components/
│   │   ├── Navigation.js
│   │   ├── Footer.js
│   │   └── ...
│   ├── [page]/
│   │   └── page.js
│   ├── layout.js
│   ├── client.layout.js
│   └── page.js
│
├── public/
│   ├── images/
│   ├── videos/
│   └── ...
│
├── package.json
└── README.md
```

### App Router

Each page has its own folder inside the `app` directory.

To create a new page:

1. Create a new folder inside `app` using lowercase letters.
2. Create a file named `page.js` inside the folder.
3. Implement the page as a React component.

Example:

```text
app/
└── about/
    └── page.js
```

The page will automatically be accessible at `/about`.

### Components

Reusable components are organized in `app/Components`.

This structure makes it possible to reuse functionality and design elements across multiple pages without duplicating code.

Examples of components:

- **Navigation:** Website navigation and logo.
- **Footer:** Shared footer displayed across the website.
- **Buttons:** Reusable buttons.
- **Cards:** Components for displaying information and features.

## Design and User Interface

The user interface is built using Material UI (MUI).

MUI is used for:

- Layouts and responsive design.
- Buttons and interactive elements.
- Typography.
- Navigation and visual components.

Styling is primarily handled through MUI's `sx` property, allowing components to be customized directly within React.

## Installation and Setup

To run the project locally, you need to have Node.js installed.

### 1. Install Yarn

```bash
npm install --global yarn
```

### 2. Install Dependencies

Navigate to the project directory and run:

```bash
yarn install
```

### 3. Start the Development Server

```bash
yarn dev
```

The website will now be available at:

[http://localhost:3000](http://localhost:3000)

## Development

While the development server is running, changes to the project files are automatically reflected in the browser through Next.js Fast Refresh.

Individual pages can be edited in their respective `page.js` files, while shared components can be modified inside `app/Components`.

## Build and Deployment

Next.js is used to build the website for production.

To create a production build, run:

```bash
yarn build
```

To start the production server, run:

```bash
yarn start
```

The project can be deployed to any hosting platform that supports Next.js, such as Netlify.
