# WhatsApp Clone 💬

A web-based clone of the WhatsApp interface built using **Node.js**, **Express**, and **MongoDB**. This application mimics the core functionality of a chat application, allowing users to view and manage messages.

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB (using Mongoose for modeling)
* **Frontend:** EJS (Embedded JavaScript), CSS, HTML
* **Methodology:** MVC (Model-View-Controller) architecture

## 📂 Project Structure

* **`model/`**: Contains Mongoose schemas (e.g., `chat.js`) defining the structure of chat messages (sender, receiver, message content, timestamp).
* **`views/`**: EJS templates that render the user interface server-side.
* **`public/`**: Static files like CSS stylesheets and client-side JavaScript.
* **`index.js`**: The main entry point of the server. It handles routing, middleware, and server startup.
* **`init.js`**: A database initialization script likely used to seed the database with sample chats/messages.
* **`ExpressError.js`**: A custom error handling class for better debugging and error management.

## 🚀 Features

* **Chat Interface:** A responsive UI styled to look like WhatsApp.
* **Message Storage:** Messages are stored persistently in a MongoDB database.
* **CRUD Operations:** Functionality to Create (send), Read (view), Update (edit), and Delete messages.
* **Error Handling:** Robust error handling using a custom `ExpressError` class.

## 🔧 How to Run

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/Yug-Thummar/Whatsapp_clone.git](https://github.com/Yug-Thummar/Whatsapp_clone.git)
    cd Whatsapp_clone
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Database Setup:**
    Make sure you have MongoDB running locally or a connection string to MongoDB Atlas.
    * Run the initialization script to seed data (optional):
        ```bash
        node init.js
        ```

4.  **Start the server:**
    ```bash
    node index.js
    ```

5.  **View the app:**
    Open your browser and navigate to `http://localhost:8080` (or the port specified in your console).
