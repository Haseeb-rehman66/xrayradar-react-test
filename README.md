# XrayRadar Error Testing Project

This React project is designed to test the XrayRadar error logging library by intentionally triggering various types of errors and logging them to your XrayRadar dashboard.

## Setup Instructions

### 1. Get Your XrayRadar Token

1. Visit [XrayRadar Dashboard](https://xrayradar.com/dashboard/tokens)
2. Create a new token or copy an existing one
3. Replace `YOUR_XRAYRADAR_TOKEN` in `src/index.tsx` with your actual token

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm start
```

The application will open at `http://localhost:3000`

## Error Testing Features

This application includes several types of error tests:

### Automatic Error Tests

- **TypeError Test**: Triggers a null reference error
- **ReferenceError Test**: Triggers an undefined variable error
- **Async Error Test**: Triggers an asynchronous operation error
- **RangeError Test**: Triggers a stack overflow error

### Manual Error Tests

- **Capture Manual Error**: Manually captures an exception using XrayRadar
- **Capture Manual Message**: Manually captures a message using XrayRadar

## How to Use

1. **Configure XrayRadar**: Make sure you've replaced the token in `src/index.tsx`
2. **Start the app**: Run `npm start`
3. **Trigger errors**: Click the various buttons to trigger different types of errors
4. **Monitor dashboard**: Check your XrayRadar dashboard at https://xrayradar.com/dashboard to see the logged errors

## Error Types Explained

### TypeError

Occurs when you try to access a property of a null or undefined object.

### ReferenceError

Occurs when you try to access a variable that hasn't been declared.

### Async Error

Occurs in asynchronous operations when promises are rejected.

### RangeError

Occurs when a numeric value is outside the allowed range of values.

## XrayRadar Configuration

The XrayRadar provider is configured with:

- **Auto-capture**: Automatically captures unhandled errors
- **Unhandled rejections**: Captures promise rejections
- **Environment**: Set to 'development'
- **Version**: Set to '1.0.0'

## Error Boundary

The application includes a custom error boundary that catches React errors and provides a fallback UI while still logging the error to XrayRadar.

## Expected Behavior

When you trigger errors:

1. The error will be caught by the error boundary (for React errors)
2. The error will be logged to XrayRadar
3. You'll see the error in your XrayRadar dashboard
4. The app may show an error fallback UI or continue running depending on the error type

## Troubleshooting

### Errors Not Appearing in Dashboard

1. Verify your XrayRadar token is correct
2. Check your network connection
3. Ensure the token has the proper permissions
4. Check the browser console for any XrayRadar-related errors

### App Crashes Completely

1. Some errors (like stack overflow) may crash the entire app
2. Restart the development server if needed
3. Use the manual error tests for safer testing

## Technologies Used

- **React 18** with TypeScript
- **@xrayradar/react** for error logging
- **CSS Grid** for responsive layout
- **Error Boundaries** for React error handling

## Development

To modify the error tests:

- Edit `src/App.tsx` to add new error types
- Update `src/App.css` for styling changes
- Modify `src/index.tsx` for XrayRadar configuration changes
