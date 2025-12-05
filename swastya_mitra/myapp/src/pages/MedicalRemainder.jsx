import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Pill, Plus, Clock, Check, X, Bell, BellOff, 
  Trash2, ArrowLeft, Calendar, AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const translations = {
  en: {
    title: "Medicine Reminder",
    addMedicine: "Add Medicine",
    medicineName: "Medicine Name",
    dosage: "Dosage",
    frequency: "Frequency",
    times: "Reminder Times",
    startDate: "Start Date",
    endDate: "End Date (Optional)",
    notes: "Notes",
    save: "Save",
    cancel: "Cancel",
    todaysDoses: "Today's Doses",
    upcoming: "Upcoming",
    taken: "Taken",
    missed: "Missed",
    pending: "Pending",
    markTaken: "Mark as Taken",
    markMissed: "Mark as Missed",
    noMedicines: "No medicines added yet",
    addFirst: "Add your first medicine reminder",
    back: "Back",
    once: "Once Daily",
    twice: "Twice Daily",
    thrice: "Three Times Daily",
    four: "Four Times Daily",
    asNeeded: "As Needed",
    activeMedicines: "Active Medicines",
    delete: "Delete",
    morning: "Morning (8:00 AM)",
    afternoon: "Afternoon (1:00 PM)",
    evening: "Evening (6:00 PM)",
    night: "Night (10:00 PM)"
  },
  hi: {
    title: "दवा रिमाइंडर",
    addMedicine: "दवा जोड़ें",
    medicineName: "दवा का नाम",
    dosage: "खुराक",
    frequency: "कितनी बार",
    times: "रिमाइंडर समय",
    startDate: "शुरू तारीख",
    endDate: "समाप्ति तारीख (वैकल्पिक)",
    notes: "नोट्स",
    save: "सेव करें",
    cancel: "रद्द करें",
    todaysDoses: "आज की खुराक",
    upcoming: "आने वाली",
    taken: "ली गई",
    missed: "छूट गई",
    pending: "बाकी",
    markTaken: "ली गई मार्क करें",
    markMissed: "छूट गई मार्क करें",
    noMedicines: "अभी कोई दवा नहीं जोड़ी",
    addFirst: "अपनी पहली दवा रिमाइंडर जोड़ें",
    back: "वापस",
    once: "दिन में एक बार",
    twice: "दिन में दो बार",
    thrice: "दिन में तीन बार",
    four: "दिन में चार बार",
    asNeeded: "जरूरत पर",
    activeMedicines: "सक्रिय दवाइयां",
    delete: "हटाएं",
    morning: "सुबह (8:00 AM)",
    afternoon: "दोपहर (1:00 PM)",
    evening: "शाम (6:00 PM)",
    night: "रात (10:00 PM)"
  },
  kn: {
    title: "ಔಷಧಿ ಜ್ಞಾಪನೆ",
    addMedicine: "ಔಷಧಿ ಸೇರಿಸಿ",
    medicineName: "ಔಷಧಿ ಹೆಸರು",
    dosage: "ಡೋಸ್",
    frequency: "ಆವರ್ತನ",
    times: "ಜ್ಞಾಪನೆ ಸಮಯ",
    startDate: "ಪ್ರಾರಂಭ ದಿನಾಂಕ",
    endDate: "ಅಂತಿಮ ದಿನಾಂಕ (ಐಚ್ಛಿಕ)",
    notes: "ಟಿಪ್ಪಣಿಗಳು",
    save: "ಉಳಿಸಿ",
    cancel: "ರದ್ದುಮಾಡಿ",
    todaysDoses: "ಇಂದಿನ ಡೋಸ್‌ಗಳು",
    upcoming: "ಮುಂಬರುವ",
    taken: "ತೆಗೆದುಕೊಂಡಿದೆ",
    missed: "ತಪ್ಪಿದ",
    pending: "ಬಾಕಿ",
    markTaken: "ತೆಗೆದುಕೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ",
    markMissed: "ತಪ್ಪಿದೆ ಎಂದು ಗುರುತಿಸಿ",
    noMedicines: "ಇನ್ನೂ ಔಷಧಿ ಸೇರಿಸಿಲ್ಲ",
    addFirst: "ನಿಮ್ಮ ಮೊದಲ ಔಷಧಿ ಜ್ಞಾಪನೆ ಸೇರಿಸಿ",
    back: "ಹಿಂದೆ",
    once: "ದಿನಕ್ಕೊಮ್ಮೆ",
    twice: "ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ",
    thrice: "ದಿನಕ್ಕೆ ಮೂರು ಬಾರಿ",
    four: "ದಿನಕ್ಕೆ ನಾಲ್ಕು ಬಾರಿ",
    asNeeded: "ಅಗತ್ಯವಿದ್ದಾಗ",
    activeMedicines: "ಸಕ್ರಿಯ ಔಷಧಿಗಳು",
    delete: "ಅಳಿಸಿ",
    morning: "ಬೆಳಿಗ್ಗೆ (8:00 AM)",
    afternoon: "ಮಧ್ಯಾಹ್ನ (1:00 PM)",
    evening: "ಸಂಜೆ (6:00 PM)",
    night: "ರಾತ್ರಿ (10:00 PM)"
  }
};

const frequencyOptions = {
  once_daily: { times: 1, default: ['08:00'] },
  twice_daily: { times: 2, default: ['08:00', '20:00'] },
  thrice_daily: { times: 3, default: ['08:00', '14:00', '20:00'] },
  four_times: { times: 4, default: ['08:00', '12:00', '18:00', '22:00'] },
  as_needed: { times: 0, default: [] }
};

export default function MedicineReminder() {
  const [language, setLanguage] = useState('en');
  const [medicines, setMedicines] = useState([]);
  const [doses, setDoses] = useState([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newMedicine, setNewMedicine] = useState({
    name: '',
    dosage: '',
    frequency: 'once_daily',
    times: ['08:00'],
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    notes: ''
  });

  const t = translations[language];

  // Load data from localStorage
  useEffect(() => {
    const savedMedicines = localStorage.getItem('swasthyaMitra_medicines');
    const savedDoses = localStorage.getItem('swasthyaMitra_doses');
    const savedLang = localStorage.getItem('swasthyaMitra_language');
    
    if (savedMedicines) setMedicines(JSON.parse(savedMedicines));
    if (savedDoses) setDoses(JSON.parse(savedDoses));
    if (savedLang) setLanguage(savedLang);
  }, []);

  // Save to localStorage
  const saveMedicines = (meds) => {
    setMedicines(meds);
    localStorage.setItem('swasthyaMitra_medicines', JSON.stringify(meds));
  };

  const saveDoses = (d) => {
    setDoses(d);
    localStorage.setItem('swasthyaMitra_doses', JSON.stringify(d));
  };

  // Generate today's doses
  const generateTodaysDoses = (meds) => {
    const today = new Date().toISOString().split('T')[0];
    const existingDoses = doses.filter(d => d.date === today);
    const newDoses = [];

    meds.forEach(med => {
      if (!med.isActive) return;
      
      med.times.forEach(time => {
        const doseId = `${med.id}-${today}-${time}`;
        const existing = existingDoses.find(d => d.id === doseId);
        
        if (!existing) {
          newDoses.push({
            id: doseId,
            medicineId: med.id,
            medicineName: med.name,
            dosage: med.dosage,
            time,
            date: today,
            status: 'pending'
          });
        }
      });
    });

    if (newDoses.length > 0) {
      const allDoses = [...doses, ...newDoses];
      saveDoses(allDoses);
    }
  };

  useEffect(() => {
    if (medicines.length > 0) {
      generateTodaysDoses(medicines);
    }
  }, [medicines]);

  // Add new medicine
  const handleAddMedicine = () => {
    const medicine = {
      id: Date.now().toString(),
      ...newMedicine,
      isActive: true,
      createdAt: new Date().toISOString()
    };

    const updatedMedicines = [...medicines, medicine];
    saveMedicines(updatedMedicines);
    
    setNewMedicine({
      name: '',
      dosage: '',
      frequency: 'once_daily',
      times: ['08:00'],
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      notes: ''
    });
    setIsAddDialogOpen(false);

    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  };

  // Update dose status
  const updateDoseStatus = (doseId, status) => {
    const updatedDoses = doses.map(d => 
      d.id === doseId 
        ? { ...d, status, updatedAt: new Date().toISOString() }
        : d
    );
    saveDoses(updatedDoses);
  };

  // Delete medicine
  const deleteMedicine = (medId) => {
    const updatedMedicines = medicines.filter(m => m.id !== medId);
    const updatedDoses = doses.filter(d => d.medicineId !== medId);
    saveMedicines(updatedMedicines);
    saveDoses(updatedDoses);
  };

  // Handle frequency change
  const handleFrequencyChange = (freq) => {
    const option = frequencyOptions[freq];
    setNewMedicine(prev => ({
      ...prev,
      frequency: freq,
      times: option.default
    }));
  };

  // Get today's doses sorted by time
  const todaysDoses = doses
    .filter(d => d.date === new Date().toISOString().split('T')[0])
    .sort((a, b) => a.time.localeCompare(b.time));

  const pendingDoses = todaysDoses.filter(d => d.status === 'pending');
  const takenDoses = todaysDoses.filter(d => d.status === 'taken');
  const missedDoses = todaysDoses.filter(d => d.status === 'missed');

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link to={createPageUrl('SwasthyaMitra')}>
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <Pill className="w-6 h-6 text-orange-500" />
              {t.title}
            </h1>
          </div>
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-24">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">EN</SelectItem>
              <SelectItem value="hi">हिं</SelectItem>
              <SelectItem value="kn">ಕ</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Add Medicine Dialog */}
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full mb-6 bg-gradient-to-r from-orange-500 to-amber-500">
              <Plus className="w-5 h-5 mr-2" />
              {t.addMedicine}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{t.addMedicine}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <Label>{t.medicineName}</Label>
                <Input
                  value={newMedicine.name}
                  onChange={(e) => setNewMedicine(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Paracetamol"
                />
              </div>
              <div>
                <Label>{t.dosage}</Label>
                <Input
                  value={newMedicine.dosage}
                  onChange={(e) => setNewMedicine(prev => ({ ...prev, dosage: e.target.value }))}
                  placeholder="e.g., 500mg, 1 tablet"
                />
              </div>
              <div>
                <Label>{t.frequency}</Label>
                <Select 
                  value={newMedicine.frequency} 
                  onValueChange={handleFrequencyChange}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="once_daily">{t.once}</SelectItem>
                    <SelectItem value="twice_daily">{t.twice}</SelectItem>
                    <SelectItem value="thrice_daily">{t.thrice}</SelectItem>
                    <SelectItem value="four_times">{t.four}</SelectItem>
                    <SelectItem value="as_needed">{t.asNeeded}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {newMedicine.frequency !== 'as_needed' && (
                <div>
                  <Label>{t.times}</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {newMedicine.times.map((time, idx) => (
                      <Input
                        key={idx}
                        type="time"
                        value={time}
                        onChange={(e) => {
                          const newTimes = [...newMedicine.times];
                          newTimes[idx] = e.target.value;
                          setNewMedicine(prev => ({ ...prev, times: newTimes }));
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div>
                <Label>{t.startDate}</Label>
                <Input
                  type="date"
                  value={newMedicine.startDate}
                  onChange={(e) => setNewMedicine(prev => ({ ...prev, startDate: e.target.value }))}
                />
              </div>

              <div>
                <Label>{t.notes}</Label>
                <Input
                  value={newMedicine.notes}
                  onChange={(e) => setNewMedicine(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="e.g., Take after food"
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)} className="flex-1">
                  {t.cancel}
                </Button>
                <Button 
                  onClick={handleAddMedicine} 
                  disabled={!newMedicine.name}
                  className="flex-1 bg-orange-500 hover:bg-orange-600"
                >
                  {t.save}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Today's Doses */}
        {todaysDoses.length > 0 && (
          <Card className="mb-6 border-0 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                {t.todaysDoses}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="flex gap-4 mb-4 text-sm">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full" />
                  <span>{t.pending}: {pendingDoses.length}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span>{t.taken}: {takenDoses.length}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <span>{t.missed}: {missedDoses.length}</span>
                </div>
              </div>

              <div className="space-y-3">
                <AnimatePresence>
                  {todaysDoses.map(dose => (
                    <motion.div
                      key={dose.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className={`p-4 rounded-xl border-2 ${
                        dose.status === 'taken' 
                          ? 'bg-green-50 border-green-200' 
                          : dose.status === 'missed'
                            ? 'bg-red-50 border-red-200'
                            : 'bg-yellow-50 border-yellow-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-full ${
                            dose.status === 'taken' 
                              ? 'bg-green-100' 
                              : dose.status === 'missed'
                                ? 'bg-red-100'
                                : 'bg-yellow-100'
                          }`}>
                            <Pill className={`w-5 h-5 ${
                              dose.status === 'taken' 
                                ? 'text-green-600' 
                                : dose.status === 'missed'
                                  ? 'text-red-600'
                                  : 'text-yellow-600'
                            }`} />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">{dose.medicineName}</h4>
                            <p className="text-sm text-gray-500">{dose.dosage}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {dose.time}
                          </Badge>
                          {dose.status === 'pending' && (
                            <div className="flex gap-1">
                              <Button 
                                size="icon" 
                                variant="ghost"
                                className="h-8 w-8 text-green-600 hover:bg-green-100"
                                onClick={() => updateDoseStatus(dose.id, 'taken')}
                              >
                                <Check className="w-4 h-4" />
                              </Button>
                              <Button 
                                size="icon" 
                                variant="ghost"
                                className="h-8 w-8 text-red-600 hover:bg-red-100"
                                onClick={() => updateDoseStatus(dose.id, 'missed')}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                          )}
                          {dose.status !== 'pending' && (
                            <Badge className={dose.status === 'taken' ? 'bg-green-500' : 'bg-red-500'}>
                              {dose.status === 'taken' ? t.taken : t.missed}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Active Medicines */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">{t.activeMedicines}</CardTitle>
          </CardHeader>
          <CardContent>
            {medicines.length === 0 ? (
              <div className="text-center py-8">
                <Pill className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                <p className="text-gray-500">{t.noMedicines}</p>
                <p className="text-sm text-gray-400">{t.addFirst}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {medicines.filter(m => m.isActive).map(med => (
                  <div 
                    key={med.id} 
                    className="p-4 bg-gray-50 rounded-xl flex items-center justify-between"
                  >
                    <div>
                      <h4 className="font-semibold">{med.name}</h4>
                      <p className="text-sm text-gray-500">{med.dosage} • {t[med.frequency.replace('_', '')]}</p>
                      {med.notes && (
                        <p className="text-xs text-gray-400 mt-1">{med.notes}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex flex-wrap gap-1">
                        {med.times.map((time, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {time}
                          </Badge>
                        ))}
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="text-red-500 hover:bg-red-50"
                        onClick={() => deleteMedicine(med.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}