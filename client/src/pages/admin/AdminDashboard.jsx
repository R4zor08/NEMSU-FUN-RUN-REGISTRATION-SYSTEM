import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Sidebar } from '../../components/layout/Sidebar';
import { adminAPI } from '../../services/api';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Select } from '../../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Users, DollarSign, Clock, Calendar, Download, Edit, Trash2, Search, MoreVertical } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { formatDate } from '../../lib/utils';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b'];

export function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [stats, setStats] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedParticipant, setSelectedParticipant] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    loadStats();
    loadParticipants();
  }, []);

  const loadStats = async () => {
    try {
      const res = await adminAPI.getStats();
      setStats(res.data.stats);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const loadParticipants = async () => {
    try {
      const res = await adminAPI.getParticipants();
      setParticipants(res.data.participants);
    } catch (error) {
      console.error('Failed to load participants:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (participant) => {
    setSelectedParticipant(participant);
    setEditData({
      fullName: participant.name,
      email: participant.email,
      contactNumber: participant.contactNumber,
      gender: participant.gender,
      category: participant.category,
      paymentStatus: participant.paymentStatus,
      tshirtSize: participant.tshirtSize,
      bibNumber: participant.bibNumber,
    });
    setShowEditModal(true);
  };

  const handleUpdateParticipant = async () => {
    try {
      await adminAPI.updateParticipant(selectedParticipant.id, editData);
      await loadParticipants();
      setShowEditModal(false);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update participant');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this participant?')) return;
    try {
      await adminAPI.deleteParticipant(id);
      await loadParticipants();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete participant');
    }
  };

  const handleExport = async () => {
    try {
      const res = await adminAPI.exportParticipants();
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'participants.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      alert('Failed to export participants');
    }
  };

  const filteredParticipants = participants.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         p.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getActiveTab = () => {
    if (location.pathname === '/admin-dashboard/participants') return 'participants';
    if (location.pathname === '/admin-dashboard/payments') return 'payments';
    if (location.pathname === '/admin-dashboard/race-kits') return 'race-kits';
    return 'overview';
  };

  const activeTab = getActiveTab();

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage NEMSU Fun Run registrations and participants</p>
        </div>

        <Tabs value={activeTab} onValueChange={(value) => {
          if (value === 'overview') navigate('/admin-dashboard');
          else if (value === 'participants') navigate('/admin-dashboard/participants');
          else if (value === 'payments') navigate('/admin-dashboard/payments');
          else if (value === 'race-kits') navigate('/admin-dashboard/race-kits');
        }}>
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="participants">Participants</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="race-kits">Race Kits</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="bg-card border-border">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Participants</CardTitle>
                  <Users className="h-4 w-4 text-blue-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats?.totalRegistrations || 0}</div>
                  <p className="text-xs text-muted-foreground mt-1">12% from last week</p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-green-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">₱{stats?.totalRevenue || 0}</div>
                  <p className="text-xs text-muted-foreground mt-1">18% from paid registrations</p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Pending Payments</CardTitle>
                  <Clock className="h-4 w-4 text-amber-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats?.pendingPayments || 0}</div>
                  <p className="text-xs text-muted-foreground mt-1">No pending payments</p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Days Until Event</CardTitle>
                  <Calendar className="h-4 w-4 text-pink-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">29</div>
                  <p className="text-xs text-muted-foreground mt-1">June 15, 2025</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <Card className="bg-card border-border lg:col-span-2">
                <CardHeader>
                  <CardTitle>Registration Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={stats?.registrationTrend || []}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="date" stroke="#9ca3af" />
                      <YAxis stroke="#9ca3af" />
                      <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
                      <Bar dataKey="count" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Category Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: '3K', value: stats?.categoryDistribution?.['3K'] || 0 },
                          { name: '5K', value: stats?.categoryDistribution?.['5K'] || 0 },
                          { name: '10K', value: stats?.categoryDistribution?.['10K'] || 0 },
                        ]}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label
                      >
                        {COLORS.map((color, index) => (
                          <Cell key={`cell-${index}`} fill={color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-card border-border">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Recent Registrations</CardTitle>
                  <Button variant="outline" size="sm" onClick={handleExport}>
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Name</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Category</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Registration Date</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Payment Status</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {participants.slice(0, 5).map((p) => (
                        <tr key={p.id} className="border-b border-border">
                          <td className="py-3 px-4">{p.name}</td>
                          <td className="py-3 px-4">{p.category}</td>
                          <td className="py-3 px-4">{formatDate(p.registrationDate)}</td>
                          <td className="py-3 px-4">
                            <Badge variant={p.paymentStatus === 'paid' ? 'paid' : 'pending'}>
                              {p.paymentStatus}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex space-x-2">
                              <Button variant="ghost" size="sm" onClick={() => handleEdit(p)}>
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => handleDelete(p.id)}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="participants">
            <Card className="bg-card border-border">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>All Participants</CardTitle>
                  <div className="flex gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search participants..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                    <Select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                      <option value="all">All Categories</option>
                      <option value="3K">3K</option>
                      <option value="5K">5K</option>
                      <option value="10K">10K</option>
                    </Select>
                    <Button variant="outline" size="sm" onClick={handleExport}>
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Name</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Email</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Category</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Bib Number</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Registration Date</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Payment Status</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredParticipants.map((p) => (
                        <tr key={p.id} className="border-b border-border">
                          <td className="py-3 px-4">{p.name}</td>
                          <td className="py-3 px-4">{p.email}</td>
                          <td className="py-3 px-4">{p.category}</td>
                          <td className="py-3 px-4">{p.bibNumber}</td>
                          <td className="py-3 px-4">{formatDate(p.registrationDate)}</td>
                          <td className="py-3 px-4">
                            <Badge variant={p.paymentStatus === 'paid' ? 'paid' : 'pending'}>
                              {p.paymentStatus}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex space-x-2">
                              <Button variant="ghost" size="sm" onClick={() => handleEdit(p)}>
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => handleDelete(p.id)}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payments">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Payment Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Participant</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Payment Date</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {participants.map((p) => (
                        <tr key={p.id} className="border-b border-border">
                          <td className="py-3 px-4">{p.name}</td>
                          <td className="py-3 px-4">₱{p.category === '3K' ? 350 : p.category === '5K' ? 450 : 550}</td>
                          <td className="py-3 px-4">{formatDate(p.registrationDate)}</td>
                          <td className="py-3 px-4">
                            <Badge variant={p.paymentStatus === 'paid' ? 'paid' : 'pending'}>
                              {p.paymentStatus}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <Button variant="ghost" size="sm" onClick={() => handleEdit(p)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="race-kits">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Race Kit Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Participant</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Bib Number</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">T-shirt Size</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Category</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Kit Status</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {participants.map((p) => (
                        <tr key={p.id} className="border-b border-border">
                          <td className="py-3 px-4">{p.name}</td>
                          <td className="py-3 px-4">{p.bibNumber}</td>
                          <td className="py-3 px-4">{p.tshirtSize}</td>
                          <td className="py-3 px-4">{p.category}</td>
                          <td className="py-3 px-4">
                            <Badge variant="distributed">Distributed</Badge>
                          </td>
                          <td className="py-3 px-4">
                            <Button variant="ghost" size="sm" onClick={() => handleEdit(p)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Participant</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 max-h-[60vh] overflow-y-auto">
            <div>
              <label className="text-sm font-medium mb-2 block">Full Name</label>
              <Input value={editData.fullName} onChange={(e) => setEditData({ ...editData, fullName: e.target.value })} />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Email</label>
              <Input value={editData.email} onChange={(e) => setEditData({ ...editData, email: e.target.value })} />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Contact Number</label>
              <Input value={editData.contactNumber} onChange={(e) => setEditData({ ...editData, contactNumber: e.target.value })} />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Gender</label>
              <Select value={editData.gender} onChange={(e) => setEditData({ ...editData, gender: e.target.value })}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Category</label>
              <Select value={editData.category} onChange={(e) => setEditData({ ...editData, category: e.target.value })}>
                <option value="3K">3K</option>
                <option value="5K">5K</option>
                <option value="10K">10K</option>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Payment Status</label>
              <Select value={editData.paymentStatus} onChange={(e) => setEditData({ ...editData, paymentStatus: e.target.value })}>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">T-shirt Size</label>
              <Select value={editData.tshirtSize} onChange={(e) => setEditData({ ...editData, tshirtSize: e.target.value })}>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Bib Number</label>
              <Input value={editData.bibNumber} onChange={(e) => setEditData({ ...editData, bibNumber: e.target.value })} />
            </div>
            <Button className="w-full" onClick={handleUpdateParticipant}>Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
