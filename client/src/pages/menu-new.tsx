import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight, User, Home, MapPin, Smartphone, Settings, Bell, Globe, HelpCircle, HeadphonesIcon, FileText, Shield } from "lucide-react";
import Header from "@/components/layout/header";
import BottomNavigation from "@/components/layout/bottom-navigation";
import { useQuery } from "@tanstack/react-query";

interface UserData {
  name: string;
  email: string;
  greeting: string;
}

export default function MenuPage() {
  const { data: userData } = useQuery<UserData>({
    queryKey: ['/api/user'],
    refetchInterval: 60000
  });
  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen">
      <Header />
      
      <div className="px-4 py-4 space-y-4 pb-20">
        {/* Profile Section */}
        <Card 
          className="bg-teal-600 text-white shadow-sm cursor-pointer hover:bg-teal-700 transition-all duration-200 transform hover:scale-105 active:scale-95"
          onClick={async () => {
            try {
              const response = await fetch('/api/menu/profile', { method: 'POST' });
              const data = await response.json();
              console.log('Profile clicked:', data);
              alert('Profile settings opened!');
            } catch (error) {
              console.error('Profile error:', error);
            }
          }}
        >
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-teal-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{userData?.name || "Inayat Ali"}</h3>
                <p className="text-sm opacity-90">{userData?.email || "inayatalikatif@Gmail.com"}</p>
              </div>
              <ChevronRight className="h-5 w-5 hover:scale-110 transition-transform" />
            </div>
          </CardContent>
        </Card>

        {/* Locations & Devices */}
        <div>
          <h3 className="text-gray-600 text-sm font-medium mb-3">Locations & Devices</h3>
          <div className="space-y-2">
            <Card 
              className="bg-white cursor-pointer hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 active:scale-95"
              onClick={async () => {
                try {
                  const response = await fetch('/api/menu/homes', { method: 'POST' });
                  const data = await response.json();
                  console.log('Manage homes:', data);
                  alert(`Found ${data.homes?.length || 0} homes`);
                } catch (error) {
                  console.error('Homes error:', error);
                }
              }}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Home className="h-5 w-5 text-gray-600" />
                    <span className="text-gray-800">Manage Homes</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400 hover:scale-110 transition-transform" />
                </div>
              </CardContent>
            </Card>

            <Card 
              className="bg-white cursor-pointer hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 active:scale-95"
              onClick={async () => {
                const locationName = prompt("Enter location name:");
                const address = prompt("Enter address:");
                if (locationName && address) {
                  try {
                    const response = await fetch('/api/menu/add-location', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ name: locationName, address })
                    });
                    const data = await response.json();
                    console.log('Add location:', data);
                    alert('Location added successfully!');
                  } catch (error) {
                    console.error('Add location error:', error);
                  }
                }
              }}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-gray-600" />
                    <span className="text-gray-800">Add New Location</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400 hover:scale-110 transition-transform" />
                </div>
              </CardContent>
            </Card>

            <Card 
              className="bg-white cursor-pointer hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 active:scale-95"
              onClick={async () => {
                try {
                  const response = await fetch('/api/menu/manage-devices', { method: 'POST' });
                  const data = await response.json();
                  console.log('Manage devices:', data);
                  alert(`Found ${data.devices?.length || 0} devices`);
                } catch (error) {
                  console.error('Devices error:', error);
                }
              }}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Smartphone className="h-5 w-5 text-gray-600" />
                    <span className="text-gray-800">Manage Devices</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400 hover:scale-110 transition-transform" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Settings */}
        <div>
          <h3 className="text-gray-600 text-sm font-medium mb-3">Settings</h3>
          <div className="space-y-2">
            <Card className="bg-white">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-gray-600" />
                    <span className="text-gray-800">Profile Settings</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="h-5 w-5 text-gray-600" />
                    <span className="text-gray-800">Notification Preferences</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-gray-600" />
                    <span className="text-gray-800">Language & Region</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Legal Info */}
        <div>
          <h3 className="text-gray-600 text-sm font-medium mb-3">Legal Info</h3>
          <div className="space-y-2">
            <Card className="bg-white">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <HelpCircle className="h-5 w-5 text-gray-600" />
                    <span className="text-gray-800">FAQ</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <HeadphonesIcon className="h-5 w-5 text-gray-600" />
                    <span className="text-gray-800">Support</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-gray-600" />
                    <span className="text-gray-800">Terms & Conditions</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-gray-600" />
                    <span className="text-gray-800">Privacy Policy</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
}