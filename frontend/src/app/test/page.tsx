export default function TestPage() {
  return (
    <div className="min-h-screen bg-blue-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-800 mb-4">Test Page Working! 🎉</h1>
        <p className="text-xl text-blue-600">If you can see this, routing is working correctly!</p>
        <div className="mt-8 p-4 bg-white rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Current Status:</h2>
          <ul className="text-left space-y-2">
            <li className="flex items-center">
              <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
              Frontend Server Running
            </li>
            <li className="flex items-center">
              <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
              Tailwind CSS Loaded
            </li>
            <li className="flex items-center">
              <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
              Routing System Active
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}





