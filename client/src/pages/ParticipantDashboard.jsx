import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { userAPI, registrationAPI } from '../services/api';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Select } from '../components/ui/select';
import { Edit, QrCode, FileText, Upload, User, Calendar, MapPin, Clock, Package, Trophy } from 'lucide-react';
import { formatDate } from '../lib/utils';

export function ParticipantDashboard() {
  const { user, updateUser, logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [qrCode, setQrCode] = useState(null);
  const [showQRModal, setShowQRModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({ fullName: '', contactNumber: '' });
  const [registerData, setRegisterData] = useState({ category: '5K', tshirtSize: 'M', paymentMethod: 'GCash' });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await userAPI.getProfile();
      setProfile(res.data.user);
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async () => {
    try {
      await userAPI.updateProfile(editData);
      updateUser(editData);
      setProfile({ ...profile, ...editData });
      setShowEditModal(false);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update profile');
    }
  };

  const handleRegisterEvent = async () => {
    try {
      await registrationAPI.registerEvent(registerData);
      await loadProfile();
      setShowRegisterModal(false);
    } catch (error) {
      alert(error.response?.data?.message || 'Registration failed');
    }
  };

  const handleGenerateQR = async () => {
    try {
      const res = await registrationAPI.generateQR();
      setQrCode(res.data.qrcode);
      setShowQRModal(true);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to generate QR code');
    }
  };

  const handleDownloadReceipt = () => {
    window.open('/api/registration/generate-receipt', '_blank');
  };

  const handleUploadPicture = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('profile_picture', file);
    try {
      const res = await userAPI.uploadProfilePicture(formData);
      setProfile({ ...profile, profilePicture: res.data.filename });
      updateUser({ profilePicture: res.data.filename });
    } catch (error) {
      alert('Failed to upload picture');
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const registration = profile?.registration;

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Participant Dashboard</h1>

        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="text-center mb-6">
                  <div className="relative inline-block">
                    <img
                      src={profile?.profilePicture ? `/uploads/${profile.profilePicture}` : '/images/default-avatar.png'}
                      alt="Profile"
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                    />
                    <label className="absolute bottom-0 right-0 bg-blue-500 rounded-full p-2 cursor-pointer">
                      <Upload className="h-4 w-4 text-white" />
                      <input type="file" className="hidden" accept="image/*" onChange={handleUploadPicture} />
                    </label>
                  </div>
                  <h2 className="text-xl font-bold">{profile?.fullName}</h2>
                  <p className="text-muted-foreground">{profile?.email}</p>
                </div>

                {registration ? (
                  <Badge variant="paid" className="mb-4">{registration.category} Runner</Badge>
                ) : (
                  <Badge variant="pending" className="mb-4">Not Registered</Badge>
                )}

                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Bib Number</span>
                    <span>{registration?.bibNumber || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Registration Date</span>
                    <span>{registration ? formatDate(registration.registrationDate) : 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Payment Status</span>
                    <Badge variant={registration?.paymentStatus === 'paid' ? 'paid' : 'pending'}>
                      {registration?.paymentStatus || 'N/A'}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button variant="outline" className="w-full" onClick={() => setShowEditModal(true)}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                  {registration ? (
                    <>
                      <Button className="w-full" onClick={handleGenerateQR}>
                        <QrCode className="h-4 w-4 mr-2" />
                        View QR Code
                      </Button>
                      <Button variant="outline" className="w-full" onClick={handleDownloadReceipt}>
                        <FileText className="h-4 w-4 mr-2" />
                        Download Receipt
                      </Button>
                    </>
                  ) : (
                    <Button className="w-full" onClick={() => setShowRegisterModal(true)}>
                      Register for Event
                    </Button>
                  )}
                  <Button variant="destructive" className="w-full" onClick={logout}>
                    Logout
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-3">
            <Tabs defaultValue="event-details">
              <TabsList className="mb-6">
                <TabsTrigger value="event-details">Event Details</TabsTrigger>
                <TabsTrigger value="race-kit">Race Kit</TabsTrigger>
                <TabsTrigger value="results">Results</TabsTrigger>
              </TabsList>

              <TabsContent value="event-details">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-2xl">NEMSU Fun Run 2025</CardTitle>
                    <p className="text-muted-foreground">Event information and schedule</p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <img src="/images/nemsu logo.jpg" alt="NEMSU Logo" className="h-12 w-12 rounded-full" />
                      <div>
                        <h3 className="font-semibold">North Eastern Mindanao State University</h3>
                        <p className="text-muted-foreground text-sm">Annual Charity Fun Run</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <Calendar className="h-5 w-5 text-blue-400 mt-1" />
                        <div>
                          <h4 className="font-semibold">Date</h4>
                          <p className="text-muted-foreground">June 15, 2025</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <MapPin className="h-5 w-5 text-blue-400 mt-1" />
                        <div>
                          <h4 className="font-semibold">Location</h4>
                          <p className="text-muted-foreground">NEMSU Campus, Surigao del Sur</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Clock className="h-5 w-5 text-blue-400 mt-1" />
                        <div>
                          <h4 className="font-semibold">Time</h4>
                          <p className="text-muted-foreground">5:00 AM - Assembly</p>
                          <p className="text-muted-foreground">5:30 AM - 10K Start</p>
                          <p className="text-muted-foreground">5:45 AM - 5K Start</p>
                          <p className="text-muted-foreground">6:00 AM - 3K Start</p>
                        </div>
                      </div>
                      {registration && (
                        <div className="flex items-start space-x-3">
                          <Trophy className="h-5 w-5 text-blue-400 mt-1" />
                          <div>
                            <h4 className="font-semibold">Your Category</h4>
                            <p className="text-muted-foreground">{registration.category} Fun Run</p>
                            <p className="text-muted-foreground">Bib Number: {registration.bibNumber}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="bg-muted p-4 rounded-lg">
                      <h4 className="font-semibold mb-3">Important Reminders</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Please arrive at least 30 minutes before your category start time</li>
                        <li>• Bring your QR code or ID for race kit collection</li>
                        <li>• Hydration stations will be available every 1km</li>
                        <li>• Medical stations will be positioned along the route</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="race-kit">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-2xl">Race Kit Information</CardTitle>
                    <p className="text-muted-foreground">Details about your race kit and collection information</p>
                  </CardHeader>
                  <CardContent>
                    {registration ? (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-semibold mb-3">Kit Contents</h3>
                          <ul className="space-y-2 text-muted-foreground">
                            <li>• Race Bib ({registration.bibNumber})</li>
                            <li>• {registration.category} Fun Run T-shirt (Size: {registration.tshirtSize})</li>
                            <li>• Race Bag</li>
                            <li>• Water Bottle</li>
                            <li>• Sponsor Flyers and Vouchers</li>
                          </ul>
                        </div>
                        <div>
                          <h3 className="font-semibold mb-3">Collection Details</h3>
                          <p className="text-muted-foreground">Date: June 14, 2025</p>
                          <p className="text-muted-foreground">Time: 9:00 AM - 5:00 PM</p>
                          <p className="text-muted-foreground">Location: NEMSU Gymnasium</p>
                        </div>
                        <div>
                          <h3 className="font-semibold mb-3">Requirements</h3>
                          <ul className="space-y-2 text-muted-foreground">
                            <li>• QR Code (available in your dashboard)</li>
                            <li>• Valid ID</li>
                            <li>• Payment receipt (if not paid online)</li>
                          </ul>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <p className="mb-4">You need to register for the event to view race kit information.</p>
                        <Button onClick={() => setShowRegisterModal(true)}>Register Now</Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="results">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-2xl">Race Results</CardTitle>
                    <p className="text-muted-foreground">View your performance and official race times</p>
                  </CardHeader>
                  <CardContent>
                    {registration ? (
                      <div className="text-center py-8">
                        <p className="mb-4">Race results will be available after the event.</p>
                        <p className="text-muted-foreground">Check back after June 15, 2025 to see your official time.</p>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <p className="mb-4">You need to register for the event to view race results.</p>
                        <Button onClick={() => setShowRegisterModal(true)}>Register Now</Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      <Dialog open={showQRModal} onOpenChange={setShowQRModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Your QR Code</DialogTitle>
          </DialogHeader>
          <div className="text-center space-y-4">
            <p className="text-sm text-muted-foreground">Present this QR code at the event for check-in and race kit collection.</p>
            {qrCode && <img src={qrCode} alt="QR Code" className="mx-auto" />}
            <div>
              <p className="font-semibold">{profile?.fullName}</p>
              {registration && (
                <>
                  <p className="text-sm">Bib #{registration.bibNumber}</p>
                  <p className="text-sm">{registration.category} Category</p>
                </>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showRegisterModal} onOpenChange={setShowRegisterModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Register for NEMSU Fun Run</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Select a category and provide necessary details to register.</p>
            <div>
              <label className="text-sm font-medium mb-2 block">Run Category</label>
              <Select value={registerData.category} onChange={(e) => setRegisterData({ ...registerData, category: e.target.value })}>
                <option value="5K">5K Run (₱450)</option>
                <option value="3K">3K Fun Run (₱350)</option>
                <option value="10K">10K Run (₱550)</option>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">T-shirt Size</label>
              <Select value={registerData.tshirtSize} onChange={(e) => setRegisterData({ ...registerData, tshirtSize: e.target.value })}>
                <option value="M">M</option>
                <option value="S">S</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Payment Method</label>
              <Select value={registerData.paymentMethod} onChange={(e) => setRegisterData({ ...registerData, paymentMethod: e.target.value })}>
                <option value="GCash">GCash</option>
                <option value="PayMaya">PayMaya</option>
                <option value="BankTransfer">Bank Transfer</option>
                <option value="Cash">Cash (Pay at Venue)</option>
              </Select>
            </div>
            <Button className="w-full" onClick={handleRegisterEvent}>Register</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Full Name</label>
              <Input
                value={editData.fullName}
                onChange={(e) => setEditData({ ...editData, fullName: e.target.value })}
                placeholder={profile?.fullName}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Contact Number</label>
              <Input
                value={editData.contactNumber}
                onChange={(e) => setEditData({ ...editData, contactNumber: e.target.value })}
                placeholder={profile?.contactNumber}
              />
            </div>
            <Button className="w-full" onClick={handleUpdateProfile}>Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
