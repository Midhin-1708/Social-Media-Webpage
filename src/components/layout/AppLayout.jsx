import Sidebar from './Sidebar'
import Header from './Header'
import BottomNavigation from './BottomNavigation'

const AppLayout = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-slate-50">
      <Sidebar />

      <div className="min-h-screen w-full lg:pl-64">
        <Header />

        <main className="w-full pb-20 lg:pb-8">
          {children}
        </main>
      </div>

      <BottomNavigation />
    </div>
  )
}

export default AppLayout