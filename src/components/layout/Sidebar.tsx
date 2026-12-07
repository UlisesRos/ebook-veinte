import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Home, Menu, X, Scissors, ChevronDown, Lock, LogOut } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAcceso } from '../../hooks/useAcceso';
import { salir } from '../../lib/acceso';

export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const tieneAcceso = useAcceso();
  const [isOpen, setIsOpen] = useState(false);

  // Mientras no haya ingresado con su email, cada módulo muestra un candado.
  const candado = !tieneAcceso && <Lock size={13} className="shrink-0 opacity-60" aria-hidden="true" />;

  const cerrarAcceso = () => {
    navigate('/');
    salir();
  };
  const [module1Open, setModule1Open] = useState(() => location.pathname === '/module1' || location.pathname.startsWith('/module1/'));
  const [module2Open, setModule2Open] = useState(() => location.pathname === '/module2' || location.pathname.startsWith('/module2/'));
  const [module3Open, setModule3Open] = useState(() => location.pathname.startsWith('/module3'));
  const [module4Open, setModule4Open] = useState(() => location.pathname.startsWith('/module4'));
  const [module5Open, setModule5Open] = useState(() => location.pathname.startsWith('/module5'));
  const [module6Open, setModule6Open] = useState(() => location.pathname.startsWith('/module6'));
  const [module7Open, setModule7Open] = useState(() => location.pathname.startsWith('/module7'));
  const [module8Open, setModule8Open] = useState(() => location.pathname.startsWith('/module8'));
  const [module9Open, setModule9Open] = useState(() => location.pathname.startsWith('/module9'));
  const [module10Open, setModule10Open] = useState(() => location.pathname.startsWith('/module10'));
  const [module11Open, setModule11Open] = useState(() => location.pathname.startsWith('/module11'));
  const [module12Open, setModule12Open] = useState(() => location.pathname.startsWith('/module12'));
  const [module13Open, setModule13Open] = useState(() => location.pathname.startsWith('/module13'));
  const [module14Open, setModule14Open] = useState(() => location.pathname.startsWith('/module14'));
  const [module15Open, setModule15Open] = useState(() => location.pathname.startsWith('/module15'));
  const [module16Open, setModule16Open] = useState(() => location.pathname.startsWith('/module16'));
  const [module17Open, setModule17Open] = useState(() => location.pathname.startsWith('/module17'));
  const [module18Open, setModule18Open] = useState(() => location.pathname.startsWith('/module18'));
  const [module19Open, setModule19Open] = useState(() => location.pathname.startsWith('/module19'));
  const [module20Open, setModule20Open] = useState(() => location.pathname.startsWith('/module20'));
  const [prevLocation, setPrevLocation] = useState(location);

  // Derived state during render (React-approved pattern — no useEffect needed)
  if (prevLocation !== location) {
    setPrevLocation(location);
    setIsOpen(false);
    if (location.pathname === '/module1' || location.pathname.startsWith('/module1/')) setModule1Open(true);
    if (location.pathname === '/module2' || location.pathname.startsWith('/module2/')) setModule2Open(true);
    if (location.pathname.startsWith('/module3')) setModule3Open(true);
    if (location.pathname.startsWith('/module4')) setModule4Open(true);
    if (location.pathname.startsWith('/module5')) setModule5Open(true);
    if (location.pathname.startsWith('/module6')) setModule6Open(true);
    if (location.pathname.startsWith('/module7')) setModule7Open(true);
    if (location.pathname.startsWith('/module8')) setModule8Open(true);
    if (location.pathname.startsWith('/module9')) setModule9Open(true);
    if (location.pathname.startsWith('/module10')) setModule10Open(true);
    if (location.pathname.startsWith('/module11')) setModule11Open(true);
    if (location.pathname.startsWith('/module12')) setModule12Open(true);
    if (location.pathname.startsWith('/module13')) setModule13Open(true);
    if (location.pathname.startsWith('/module14')) setModule14Open(true);
    if (location.pathname.startsWith('/module15')) setModule15Open(true);
    if (location.pathname.startsWith('/module16')) setModule16Open(true);
    if (location.pathname.startsWith('/module17')) setModule17Open(true);
    if (location.pathname.startsWith('/module18')) setModule18Open(true);
    if (location.pathname.startsWith('/module19')) setModule19Open(true);
    if (location.pathname.startsWith('/module20')) setModule20Open(true);
  }

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow-md lg:hidden text-dark hover:bg-white transition-colors"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-dark/20 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-40 h-screen w-72 bg-white border-r border-border transition-transform duration-300 ease-in-out lg:translate-x-0 flex flex-col",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo Area */}
        <div className="p-6 border-b border-border flex items-center justify-center">
          <img src="/logodos.png" alt="Veinte Studio Logo" className="h-16 object-contain invert" />
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">

          {/* Inicio */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              cn(
                "sidebar-item flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )
            }
          >
            <Home size={18} />
            <span className="font-body">Inicio</span>
          </NavLink>

          {/* Módulo I — collapsible group */}
          <div>
            <button
              onClick={() => setModule1Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                (location.pathname === '/module1' || location.pathname.startsWith('/module1/'))
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo I: Costura Inicial</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module1Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            {/* Sub-items */}
            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module1Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                {/* Go to module1 page */}
                <NavLink
                  to="/module1"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>

                {/* Práctica Módulo I */}
                <NavLink
                  to="/module1/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo II — collapsible group */}
          <div>
            <button
              onClick={() => setModule2Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                (location.pathname === '/module2' || location.pathname.startsWith('/module2/'))
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo II: Técnicas Fundamentales</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module2Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            {/* Sub-items */}
            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module2Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module2"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>

                <NavLink
                  to="/module2/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo III — collapsible group */}
          <div>
            <button
              onClick={() => setModule3Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module3')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo III: Forro y Fuelle</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module3Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            {/* Sub-items */}
            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module3Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module3"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module3/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo IV — collapsible group */}
          <div>
            <button
              onClick={() => setModule4Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module4')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo IV: Bies y Cierres</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module4Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module4Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module4"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module4/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo V — collapsible group */}
          <div>
            <button
              onClick={() => setModule5Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module5')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo V: Abrojos y Broches</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module5Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module5Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module5"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module5/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo VI — collapsible group */}
          <div>
            <button
              onClick={() => setModule6Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module6')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo VI: Piquetes</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module6Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module6Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module6"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module6/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo VII — collapsible group */}
          <div>
            <button
              onClick={() => setModule7Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module7')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo VII: Tipos de Telas</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module7Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module7Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module7"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module7/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo VIII — collapsible group */}
          <div>
            <button
              onClick={() => setModule8Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module8')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo VIII: Interiores</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module8Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module8Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module8"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module8/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo IX — collapsible group */}
          <div>
            <button
              onClick={() => setModule9Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module9')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo IX: Decoración</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module9Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module9Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module9"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module9/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo X — collapsible group */}
          <div>
            <button
              onClick={() => setModule10Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module10')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo X: Márgenes de Costura</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module10Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module10Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module10"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module10/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo XI — collapsible group */}
          <div>
            <button
              onClick={() => setModule11Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module11')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo XI: Moldería</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module11Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module11Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module11"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module11/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo XII — collapsible group */}
          <div>
            <button
              onClick={() => setModule12Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module12')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo XII: Prensatelas</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module12Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module12Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module12"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module12/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo XIII — collapsible group */}
          <div>
            <button
              onClick={() => setModule13Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module13')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo XIII: Composición de Telas</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module13Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module13Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module13"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module13/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo XIV — collapsible group */}
          <div>
            <button
              onClick={() => setModule14Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module14')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo XIV: Esenciales a la Hora de Coser</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module14Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module14Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module14"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module14/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo XV — collapsible group */}
          <div>
            <button
              onClick={() => setModule15Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module15')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo XV: Cómo Calcular Tela</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module15Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module15Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module15"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module15/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo XVI — collapsible group */}
          <div>
            <button
              onClick={() => setModule16Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module16')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo XVI: Costura y Emprendimiento</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module16Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module16Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module16"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module16/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo XVII — collapsible group */}
          <div>
            <button
              onClick={() => setModule17Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module17')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo XVII: Adaptación de Moldes Básicos</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module17Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module17Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module17"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module17/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo XVIII — collapsible group */}
          <div>
            <button
              onClick={() => setModule18Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module18')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo XVIII: Costura Consciente</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module18Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module18Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module18"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module18/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo XIX — collapsible group */}
          <div>
            <button
              onClick={() => setModule19Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module19')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo XIX: La Magia de Crear</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module19Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module19Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module19"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module19/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

          {/* Módulo XX — collapsible group */}
          <div>
            <button
              onClick={() => setModule20Open((v) => !v)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname.startsWith('/module20')
                  ? "bg-dark/95 text-white shadow-sm"
                  : "text-muted-foreground hover:bg-white/60 hover:text-dark"
              )}
            >
              <Scissors size={18} className="shrink-0" />
              <span className="font-body flex-1 text-left">Módulo XX: Identidad Navideña</span>
              {candado}
              <ChevronDown
                size={14}
                className={cn(
                  "shrink-0 transition-transform duration-200",
                  module20Open ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                module20Open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="pl-4 pt-1 space-y-1">
                <NavLink
                  to="/module20"
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Teoría</span>
                </NavLink>
                <NavLink
                  to="/module20/practica"
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 border-l-2",
                      isActive
                        ? "border-dark text-dark bg-dark/5"
                        : "border-border/40 text-muted-foreground hover:text-dark hover:bg-white/60 hover:border-dark/30"
                    )
                  }
                >
                  <span className="font-body">Práctica</span>
                </NavLink>
              </div>
            </div>
          </div>

        </nav>

        {/* Footer Area */}
        <div className="p-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground font-body">
            © {new Date().getFullYear()} Veinte Studio
          </p>
          {tieneAcceso && (
            <button
              onClick={cerrarAcceso}
              className="mt-2 inline-flex min-h-11 items-center gap-1.5 rounded-md px-3 text-xs text-muted-foreground font-body underline-offset-4 transition-colors duration-150 hover:text-dark hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark"
            >
              <LogOut size={13} aria-hidden="true" />
              Cerrar acceso en este dispositivo
            </button>
          )}
        </div>
      </aside>
    </>
  );
}