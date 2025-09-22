import express, { type NextFunction, type Request, type Response, type ErrorRequestHandler } from "express";
import path from "path";
import { fileURLToPath } from "url";

// ESM-compatible __filename and __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port: number = 8080;

// Serve static files from the 'public' directory
// app.use(express.static('public'));

// You can also specify a virtual path prefix
// app.use('/static', express.static('public'));

// Using absolute path (recommended)
app.use('/assets', express.static(path.join(__dirname, '../public')));

app.get('/', (_req, res) => {
  res.send(`
    <h1>Static Files Example</h1>
    <img src="/images/logo.png" alt="Logo">
    <link rel="stylesheet" href="/css/style.css">
    <script src="/js/script.js"></script>
  `);
});

app.use(express.json())

// Middleware: parse URL-encoded form data
app.use(express.urlencoded({ extended: true }));

// POST route for form data
app.post("/api/form", (req, res) => {
  console.log("Received Form body:", req.body);
  res.status(201).json({ message: "Form data received", data: req.body });
});

// Respond to GET request on the root route
app.get('/', (_req, res) => {
    res.send('GET request to the homepage');
});

// Respond to POST request on the root route
app.post('/', (_req, res) => {
    res.send('POST request to the homepage');
});

// Respond to GET request on the /about route
app.get('/about', (_req, res) => {
    res.send('About page');
});

app.get('/users/:userId/books/:bookId', (req, res) => {
// Access parameters using req.params
res.send(`User ID: ${req.params.userId}, Book ID: ${req.params.bookId}`);
});

// Route handling query parameters
app.get('/search', (req, res) => {
    // Access query parameters using req.query
    const { q, category } = req.query;
    res.send(`Search query: ${q}, Category: ${category || 'none'}`);
});

// POST route for JSON data
app.post("/api/json", (req, res) => {
    console.log("Received JSON body:", req.body);
    res.status(201).json({ message: "JSON received", data: req.body });
});

// Route that may throw an error
// This route throws the error directly in synchronous code.
// Express can automatically catch synchronous errors thrown in route handlers or middleware.
// Express sees the thrown error and passes it directly to the error-handling middleware (errorHandler).
// That’s why you get 500 and “Something broke!” without explicitly calling next(error).
app.get('/error', (req, res) => {
    throw new Error('Something went wrong!'); // Simulating an error
});


// Simulating an asynchronous operation that fails
// setTimeout is asynchronous.
// Express cannot automatically catch errors thrown asynchronously, because the throw happens in a later callback, outside the original call stack.
// he app would crash, because Express never sees that error.
// That’s why you manually catch the error and call next(error) so that Express can forward it to the error-handling middleware.
app.get('/async-error', (req, res, next) => {
    setTimeout(() => {
        try { // Something that might fail

            const result = nonExistentFunction(); // This will throw an error
            res.send(result);
        }
        catch (error) {
            next(error); // Pass errors to Express  
        }
    }, 100);
});

// Catch-all 404 handler (must be after routes)
app.use((_req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});

// Custom error handling middleware
// Must have four parameters to be recognized as an error handler
const errorHandler: ErrorRequestHandler = (err, _req: Request, res: Response, _next: NextFunction) => {
    console.error((err as Error).stack);
    res.status(500).send('Something broke!');
};
app.use(errorHandler);


app.listen(port, () => {
    console.info(`Server is listning to port ${port}`);
});