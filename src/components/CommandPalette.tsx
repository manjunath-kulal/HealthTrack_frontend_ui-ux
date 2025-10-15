import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Calendar, 
  FileText, 
  Users, 
  Settings, 
  BarChart3, 
  CreditCard, 
  HelpCircle,
  ArrowRight,
  Command
} from 'lucide-react';
import { Button } from './ui/button';

const commands = [
  { id: '1', title: 'View Dashboard', icon: BarChart3, category: 'Navigation' },
  { id: '2', title: 'Schedule Appointment', icon: Calendar, category: 'Actions' },
  { id: '3', title: 'Patient Records', icon: FileText, category: 'Navigation' },
  { id: '4', title: 'Manage Users', icon: Users, category: 'Navigation' },
  { id: '5', title: 'Settings', icon: Settings, category: 'Navigation' },
  { id: '6', title: 'Billing & Payments', icon: CreditCard, category: 'Navigation' },
  { id: '7', title: 'Help Center', icon: HelpCircle, category: 'Support' },
  { id: '8', title: 'Start Free Trial', icon: ArrowRight, category: 'Actions' },
];

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filteredCommands = commands.filter(cmd =>
    cmd.title.toLowerCase().includes(search.toLowerCase()) ||
    cmd.category.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen(open => !open);
      }

      if (!isOpen) return;

      if (e.key === 'Escape') {
        setIsOpen(false);
        setSearch('');
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(i => (i + 1) % filteredCommands.length);
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(i => (i - 1 + filteredCommands.length) % filteredCommands.length);
      }

      if (e.key === 'Enter' && filteredCommands.length > 0) {
        e.preventDefault();
        handleSelect(filteredCommands[selectedIndex]);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [isOpen, filteredCommands, selectedIndex]);

  const handleSelect = (command: typeof commands[0]) => {
    console.log('Selected:', command.title);
    setIsOpen(false);
    setSearch('');
    setSelectedIndex(0);
  };

  return (
    <>
      {/* Trigger Button */}
      <Button
        variant="outline"
        onClick={() => setIsOpen(true)}
        className="hidden md:flex items-center gap-2 text-muted-foreground hover:text-foreground"
      >
        <Search className="w-4 h-4" />
        <span className="text-sm">Search...</span>
        <kbd className="hidden lg:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100">
          <Command className="w-3 h-3" />K
        </kbd>
      </Button>

      {/* Command Palette Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />

            {/* Command Palette */}
            <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] px-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ duration: 0.2 }}
                className="w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
              >
                {/* Search Input */}
                <div className="flex items-center gap-3 px-4 py-4 border-b border-border">
                  <Search className="w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Type a command or search..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setSelectedIndex(0);
                    }}
                    className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                    autoFocus
                  />
                  <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-50">
                    ESC
                  </kbd>
                </div>

                {/* Commands List */}
                <div className="max-h-[400px] overflow-y-auto p-2">
                  {filteredCommands.length === 0 ? (
                    <div className="py-12 text-center text-muted-foreground text-sm">
                      No results found.
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {filteredCommands.map((command, index) => {
                        const Icon = command.icon;
                        return (
                          <motion.button
                            key={command.id}
                            onClick={() => handleSelect(command)}
                            onMouseEnter={() => setSelectedIndex(index)}
                            initial={false}
                            animate={{
                              backgroundColor: selectedIndex === index 
                                ? 'rgba(59, 130, 246, 0.1)' 
                                : 'transparent',
                            }}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                              selectedIndex === index 
                                ? 'text-foreground' 
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              selectedIndex === index 
                                ? 'bg-blue-500 text-white' 
                                : 'bg-muted'
                            }`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm font-medium">{command.title}</div>
                              <div className="text-xs opacity-60">{command.category}</div>
                            </div>
                            {selectedIndex === index && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                              >
                                <ArrowRight className="w-4 h-4" />
                              </motion.div>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="px-4 py-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <kbd className="px-1.5 py-0.5 rounded bg-muted">↑</kbd>
                      <kbd className="px-1.5 py-0.5 rounded bg-muted">↓</kbd>
                      <span className="ml-1">Navigate</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <kbd className="px-1.5 py-0.5 rounded bg-muted">↵</kbd>
                      <span className="ml-1">Select</span>
                    </div>
                  </div>
                  <div>
                    <kbd className="px-1.5 py-0.5 rounded bg-muted">ESC</kbd>
                    <span className="ml-1">Close</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
