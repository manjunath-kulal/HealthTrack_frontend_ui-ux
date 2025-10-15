import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, FileText, BarChart3, ChevronRight } from 'lucide-react';

const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'appointments', label: 'Appointments', icon: Calendar },
  { id: 'patients', label: 'Patients', icon: Users },
  { id: 'records', label: 'Records', icon: FileText },
];

export function ProductPreview() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_50%)] -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-4">
            <span className="text-sm text-purple-600 dark:text-purple-400">Interactive Preview</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            See HealthTrack in{' '}
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Action
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the power of our platform with this interactive preview
          </p>
        </motion.div>

        {/* Preview Container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-card border border-border rounded-2xl p-1.5 gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className="relative px-6 py-3 rounded-xl transition-colors"
                  >
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className={`relative z-10 flex items-center gap-2 ${
                      activeTab === tab.id ? 'text-white' : 'text-muted-foreground'
                    }`}>
                      <Icon className="w-4 h-4" />
                      <span className="hidden sm:inline">{tab.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preview Screen */}
          <div className="relative bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-3xl p-2 border border-border">
            {/* Browser Chrome */}
            <div className="bg-card rounded-2xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <div className="bg-muted rounded-lg px-4 py-1.5 text-xs text-muted-foreground max-w-md w-full flex items-center gap-2">
                    <span>🔒</span>
                    <span>app.healthtrack.com/{activeTab}</span>
                  </div>
                </div>
              </div>

              {/* Content Area */}
              <div className="bg-muted/30 p-8 min-h-[500px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {activeTab === 'dashboard' && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {[
                            { label: 'Total Patients', value: '1,842', trend: '+12%' },
                            { label: 'Appointments Today', value: '24', trend: '+5%' },
                            { label: 'Revenue (MTD)', value: '$45,231', trend: '+18%' },
                          ].map((stat, i) => (
                            <motion.div
                              key={stat.label}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.1 }}
                              className="bg-card rounded-xl p-6 border border-border"
                            >
                              <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                              <div className="flex items-end justify-between">
                                <p className="text-2xl font-bold">{stat.value}</p>
                                <span className="text-sm text-green-500">{stat.trend}</span>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                          className="bg-card rounded-xl p-6 border border-border"
                        >
                          <h3 className="font-semibold mb-4">Recent Activity</h3>
                          <div className="space-y-3">
                            {[
                              { name: 'Dr. Sarah Chen', action: 'Completed patient consultation', time: '2 min ago' },
                              { name: 'Dr. Mike Johnson', action: 'Updated medical records', time: '15 min ago' },
                              { name: 'Dr. Emily Davis', action: 'Scheduled new appointment', time: '23 min ago' }
                            ].map((activity, i) => (
                              <div key={i} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                                  {activity.name.charAt(0)}
                                </div>
                                <div className="flex-1">
                                  <p className="text-sm font-medium">{activity.name}</p>
                                  <p className="text-xs text-muted-foreground">{activity.action}</p>
                                </div>
                                <span className="text-xs text-muted-foreground">{activity.time}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      </div>
                    )}

                    {activeTab === 'appointments' && (
                      <div className="bg-card rounded-xl p-6 border border-border">
                        <div className="flex items-center justify-between mb-6">
                          <h3 className="font-semibold">Today's Schedule</h3>
                          <button className="text-sm text-blue-500 hover:underline">View All</button>
                        </div>
                        <div className="space-y-3">
                          {[
                            { time: '09:00 AM', patient: 'Sarah Johnson', type: 'Check-up' },
                            { time: '10:30 AM', patient: 'Mike Davis', type: 'Consultation' },
                            { time: '02:00 PM', patient: 'Emily Chen', type: 'Follow-up' },
                            { time: '03:30 PM', patient: 'James Wilson', type: 'Physical' },
                          ].map((appointment, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1 }}
                              whileHover={{ x: 5 }}
                              className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors cursor-pointer"
                            >
                              <div className="text-sm text-muted-foreground min-w-[80px]">{appointment.time}</div>
                              <div className="flex-1">
                                <p className="font-medium">{appointment.patient}</p>
                                <p className="text-sm text-muted-foreground">{appointment.type}</p>
                              </div>
                              <ChevronRight className="w-4 h-4 text-muted-foreground" />
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'patients' && (
                      <div className="bg-card rounded-xl p-6 border border-border">
                        <div className="flex items-center justify-between mb-6">
                          <h3 className="font-semibold">Patient Directory</h3>
                          <div className="flex gap-2">
                            <div className="h-9 w-48 bg-muted rounded-lg" />
                            <div className="h-9 w-24 bg-blue-500 rounded-lg" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          {[
                            { name: 'Sarah Johnson', id: 'PT-1842', age: '34', status: 'Active' },
                            { name: 'Mike Davis', id: 'PT-1843', age: '45', status: 'Active' },
                            { name: 'Emily Chen', id: 'PT-1844', age: '28', status: 'Active' },
                            { name: 'James Wilson', id: 'PT-1845', age: '52', status: 'Follow-up' },
                            { name: 'Lisa Anderson', id: 'PT-1846', age: '39', status: 'Active' }
                          ].map((patient, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.05 }}
                              whileHover={{ scale: 1.01 }}
                              className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors cursor-pointer"
                            >
                              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium">
                                {patient.name.split(' ').map(n => n[0]).join('')}
                              </div>
                              <div className="flex-1">
                                <p className="font-medium">{patient.name}</p>
                                <p className="text-xs text-muted-foreground">{patient.id} • Age {patient.age}</p>
                              </div>
                              <div className="px-3 py-1 bg-green-500/10 text-green-600 rounded-full text-xs font-medium">
                                {patient.status}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'records' && (
                      <div className="space-y-4">
                        <div className="bg-card rounded-xl p-6 border border-border">
                          <h3 className="font-semibold mb-4">Recent Records</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                              { title: 'Annual Physical Exam', date: 'Oct 8, 2025', patient: 'Sarah Johnson' },
                              { title: 'Lab Results - Blood Work', date: 'Oct 7, 2025', patient: 'Mike Davis' },
                              { title: 'X-Ray Report', date: 'Oct 6, 2025', patient: 'Emily Chen' },
                              { title: 'Prescription Refill', date: 'Oct 5, 2025', patient: 'James Wilson' }
                            ].map((record, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                                className="p-4 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-lg border border-border cursor-pointer"
                              >
                                <div className="flex items-start gap-3">
                                  <FileText className="w-8 h-8 text-blue-500 flex-shrink-0" />
                                  <div className="flex-1">
                                    <p className="font-medium mb-1">{record.title}</p>
                                    <p className="text-xs text-muted-foreground">{record.patient} • {record.date}</p>
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
