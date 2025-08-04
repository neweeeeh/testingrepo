import Link from 'next/link'
import { 
  FileText, 
  Search, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Shield,
  Users,
  TrendingUp,
  Activity,
  ArrowRight,
  Star,
  Bell,
  Zap
} from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-2 rounded-lg">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">SevaLink</h1>
                  <p className="text-sm text-gray-600 font-hindi">सेवालिंक - जन सेवा पोर्टल</p>
                </div>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/complaints/new" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                File Complaint
              </Link>
              <Link href="/complaints/track" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Track Status
              </Link>
              <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Dashboard
              </Link>
              <Link href="/admin/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Admin Login
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-800 mb-4">
                <Zap className="w-4 h-4 mr-2" />
                Now Live - Government Complaint Portal
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight">
              Your Voice,
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Government's Priority
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
              Experience seamless government service delivery through our unified complaint portal. 
              File complaints, track progress, and get resolutions faster than ever before.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/complaints/new" className="group bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                <FileText className="w-5 h-5 mr-3 inline" />
                File Your Complaint
                <ArrowRight className="w-5 h-5 ml-2 inline group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/complaints/track" className="group bg-white text-gray-700 px-8 py-4 rounded-xl border-2 border-gray-200 hover:border-blue-300 hover:text-blue-600 transition-all duration-200 font-semibold text-lg shadow-sm hover:shadow-md">
                <Search className="w-5 h-5 mr-3 inline" />
                Track Complaint
              </Link>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">1,000+</div>
                <div className="text-sm text-gray-600">Complaints Resolved</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">92%</div>
                <div className="text-sm text-gray-600">Satisfaction Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-2">18hrs</div>
                <div className="text-sm text-gray-600">Avg Response Time</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">8</div>
                <div className="text-sm text-gray-600">Departments</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Why Citizens Choose SevaLink
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Modern technology meets government efficiency to deliver exceptional citizen services
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">One-Stop Portal</h3>
              <p className="text-gray-600 leading-relaxed">
                Access all government departments through a single, unified interface. No more visiting multiple offices or websites.
              </p>
            </div>
            
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Bell className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Real-Time Updates</h3>
              <p className="text-gray-600 leading-relaxed">
                Stay informed with instant SMS and email notifications at every step of your complaint resolution process.
              </p>
            </div>
            
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Smart AI Routing</h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced AI automatically routes your complaint to the right department and officer for faster resolution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Department Categories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Government Departments at Your Service
            </h2>
            <p className="text-xl text-gray-600">
              File complaints across all major government services with just a few clicks
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Electricity Board', icon: '⚡', category: 'electricity', desc: 'Power outages, billing issues' },
              { name: 'Indian Railways', icon: '🚂', category: 'railways', desc: 'Train services, bookings' },
              { name: 'Municipal Corp.', icon: '🏛️', category: 'municipal', desc: 'City services, sanitation' },
              { name: 'Police Services', icon: '👮', category: 'police', desc: 'Safety, security, traffic' },
              { name: 'Water Supply', icon: '💧', category: 'water', desc: 'Water quality, supply issues' },
              { name: 'Roads & Transport', icon: '🛣️', category: 'roads', desc: 'Road maintenance, RTO' },
              { name: 'Health Services', icon: '🏥', category: 'health', desc: 'Hospitals, medical facilities' },
              { name: 'Education Dept.', icon: '📚', category: 'education', desc: 'Schools, scholarships' }
            ].map((dept) => (
              <Link 
                key={dept.category}
                href={`/complaints/new?category=${dept.category}`}
                className="group bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{dept.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{dept.name}</h3>
                <p className="text-sm text-gray-600">{dept.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple, transparent, and efficient complaint resolution process
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'File Complaint', desc: 'Submit your complaint with details and attachments', icon: FileText },
              { step: '2', title: 'Auto-Routing', desc: 'AI routes to the right department automatically', icon: TrendingUp },
              { step: '3', title: 'Track Progress', desc: 'Monitor status with real-time updates', icon: Activity },
              { step: '4', title: 'Get Resolution', desc: 'Receive solution and provide feedback', icon: CheckCircle }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Make Your Voice Heard?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of citizens who have successfully resolved their complaints through SevaLink
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/complaints/new" className="bg-white text-blue-600 px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors font-semibold text-lg">
              <FileText className="w-5 h-5 mr-2 inline" />
              File Your First Complaint
            </Link>
            <Link href="/showcase" className="border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-600 transition-colors font-semibold text-lg">
              View Live Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">SevaLink</h3>
                  <p className="text-sm text-gray-400 font-hindi">सेवालिंक</p>
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Bridging the gap between citizens and government through technology and transparency.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/complaints/new" className="hover:text-white transition-colors">File Complaint</Link></li>
                <li><Link href="/complaints/track" className="hover:text-white transition-colors">Track Status</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
                <li><Link href="/showcase" className="hover:text-white transition-colors">Demo</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Departments</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/complaints/new?category=electricity" className="hover:text-white transition-colors">Electricity</Link></li>
                <li><Link href="/complaints/new?category=railways" className="hover:text-white transition-colors">Railways</Link></li>
                <li><Link href="/complaints/new?category=municipal" className="hover:text-white transition-colors">Municipal</Link></li>
                <li><Link href="/complaints/new?category=police" className="hover:text-white transition-colors">Police</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-3 text-gray-400">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>1800-XXX-XXXX</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  <span>support@sevalink.gov.in</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>Bihar, India</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 SevaLink. All rights reserved. | Government of Bihar Initiative</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
