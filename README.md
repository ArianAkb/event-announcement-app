# React Advanced Routing Project

[**Project Name**](https://your-vercel-link-here.vercel.app/)

This project is an advanced demonstration of **React Router (v7)**. It serves as a practical guide for managing complex navigation structures, fetching and submitting data directly within routing components, and handling errors seamlessly in a React application.

## Core Concepts Explained

This project leverages several powerful patterns provided by `react-router-dom`:

*   **`createBrowserRouter` & `RouterProvider`**: The modern way to define application routes configuration outside of the component tree, allowing for data-driven routing.
*   **Nested Routing**: The app uses `children` routes and `Outlet` components (found in `RootLayout` and `EventRootLayout`) to manage page layouts where only parts of the page content change.
*   **Data Loaders (`loader`)**: Instead of `useEffect` for data fetching, the project uses `loader` functions. These fetch data *before* the component renders, preventing loading states inside components and ensuring data is ready upon navigation.
*   **Data Actions (`action`)**: The project handles form submissions through `action` functions. This allows for clean, declarative data mutations without needing to manage form states or event handlers inside components.
*   **Dynamic Route Parameters**: Using paths like `:eventId` to load specific event details dynamically.
*   **Error Handling (`errorElement`)**: Centralized error management to catch and display issues that occur during data fetching or routing, providing a better user experience than blank screens.

## Technologies Used

*   **React**: The UI library for building the interface.
*   **React Router (v7)**: Used for all navigation, data loading, and form action logic.
*   **React Scripts**: Build tools and development environment setup.
*   **CSS Modules**: For scoped, component-level styling.
