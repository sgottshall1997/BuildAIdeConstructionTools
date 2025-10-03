import { Link } from "wouter";

export default function Tools() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50 flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-12">
          Choose Your Tools
        </h1>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <Link href="/dashboard" data-testid="link-pro-tools">
            <button 
              className="px-8 py-6 bg-cyan-600 text-white text-xl font-semibold rounded-lg hover:bg-cyan-700 transition-colors shadow-lg hover:shadow-xl w-64"
              data-testid="button-enter-pro-tools"
            >
              Enter Pro Tools
            </button>
          </Link>
          
          <Link href="/consumer-dashboard" data-testid="link-homeowner-tools">
            <button 
              className="px-8 py-6 bg-blue-600 text-white text-xl font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl w-64"
              data-testid="button-enter-homeowner-tools"
            >
              Enter Homeowner Tools
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
