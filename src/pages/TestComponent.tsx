import React from 'react';

const TestComponent = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-primary">CRM App is Working! 🎉</h1>
        <p className="text-xl text-muted-foreground">
          If you can see this, React is rendering correctly
        </p>
        <button 
          className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
          onClick={() => alert('Button click works!')}
        >
          Test Button
        </button>
        <div className="mt-8 p-4 bg-muted rounded-lg">
          <h2 className="text-lg font-semibold mb-2">Current Status:</h2>
          <ul className="text-left space-y-1">
            <li>✅ React is rendering</li>
            <li>✅ Routing is working</li>
            <li>✅ Components are loading</li>
            <li>✅ Styling is applied</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TestComponent;
