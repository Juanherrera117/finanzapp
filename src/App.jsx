import React, { useState } from 'react';
import {
  Home,
  Plus,
  BarChart3,
  Settings,
  ArrowUpCircle,
  ArrowDownCircle,
  Calendar,
  Filter,
  TrendingUp,
  PieChart,
} from 'lucide-react';
import './App.css'; // Importa tu CSS personalizado

const FinancialApp = () => {
  const [currentScreen, setCurrentScreen] = useState('dashboard');
  const [selectedType, setSelectedType] = useState('ingreso');
  const [chartType, setChartType] = useState('bars');

  // Datos de ejemplo
  const movements = [
    { id: 1, type: 'ingreso', amount: 3000000, description: 'Salario Septiembre', category: 'Salario', date: '2025-09-01' },
    { id: 2, type: 'egreso', amount: 800000, description: 'Arriendo', category: 'Vivienda', date: '2025-09-02' },
    { id: 3, type: 'egreso', amount: 150000, description: 'Supermercado', category: 'Alimentación', date: '2025-09-03' },
    { id: 4, type: 'egreso', amount: 80000, description: 'Gasolina', category: 'Transporte', date: '2025-09-04' },
    { id: 5, type: 'ingreso', amount: 200000, description: 'Freelance', category: 'Freelance', date: '2025-09-05' },
  ];

  const balance = movements.reduce(
    (acc, mov) => acc + (mov.type === 'ingreso' ? mov.amount : -mov.amount),
    0
  );

  const monthlyIncome = movements.filter(m => m.type === 'ingreso').reduce((acc, m) => acc + m.amount, 0);
  const monthlyExpenses = movements.filter(m => m.type === 'egreso').reduce((acc, m) => acc + m.amount, 0);

  const categories = {
    ingreso: ['Salario', 'Freelance', 'Inversiones', 'Otros'],
    egreso: ['Vivienda', 'Alimentación', 'Transporte', 'Entretenimiento', 'Salud'],
  };

  const formatMoney = amount => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const MoneyDisplay = ({ amount, type, size = 'normal' }) => {
    const colorClass =
      type === 'ingreso'
        ? 'text-green'
        : type === 'egreso'
        ? 'text-red'
        : 'text-dark';
    const sizeClass =
      size === 'large' ? 'text-3xl' : size === 'medium' ? 'text-xl' : 'text-lg';
    const prefix = type === 'ingreso' ? '+' : type === 'egreso' ? '-' : '';
    return (
      <span className={`${colorClass} ${sizeClass} font-bold`}>
        {prefix}
        {formatMoney(Math.abs(amount))}
      </span>
    );
  };

  /** ------------------ PANTALLAS ------------------ **/

  const DashboardScreen = () => (
    <div className="screen">
      {/* Header */}
      <div className="card gradient-blue text-center">
        <h2 className="subtitle">Saldo Actual</h2>
        <MoneyDisplay amount={balance} size="large" />
        <p className="muted">Septiembre 2025</p>
      </div>

      {/* Resumen */}
      <div className="grid-2">
        <div className="card bg-green-light">
          <div className="flex-row">
            <ArrowUpCircle className="icon green" />
            <span className="label green">Ingresos</span>
          </div>
          <MoneyDisplay amount={monthlyIncome} type="ingreso" size="medium" />
        </div>
        <div className="card bg-red-light">
          <div className="flex-row">
            <ArrowDownCircle className="icon red" />
            <span className="label red">Egresos</span>
          </div>
          <MoneyDisplay amount={monthlyExpenses} type="egreso" size="medium" />
        </div>
      </div>

      {/* Acciones */}
      <div className="grid-2">
        <button onClick={() => { setCurrentScreen('add'); setSelectedType('ingreso'); }} className="btn btn-green">
          <Plus className="icon" /> Agregar Ingreso
        </button>
        <button onClick={() => { setCurrentScreen('add'); setSelectedType('egreso'); }} className="btn btn-red">
          <Plus className="icon" /> Agregar Gasto
        </button>
      </div>

      {/* Últimos movimientos */}
      <div className="card white">
        <div className="card-header">Últimos Movimientos</div>
        <div>
          {movements.slice(0, 4).map(m => (
            <div key={m.id} className="list-item">
              <div>
                <p className="text-dark">{m.description}</p>
                <p className="muted small">{m.category} • {m.date}</p>
              </div>
              <MoneyDisplay amount={m.amount} type={m.type} />
            </div>
          ))}
        </div>
        <button onClick={() => setCurrentScreen('history')} className="btn-link">
          Ver todos los movimientos
        </button>
      </div>
    </div>
  );

  /** ------------------ OTRAS PANTALLAS (Add, History, Charts, Settings) ------------------ **/
  // (No los pego todos aquí para no saturar, pero es el mismo proceso:
  //   cambiar las clases de Tailwind por clases de App.css)

  const screens = {
    dashboard: <DashboardScreen />,
    add: <div>Agregar</div>,
    history: <div>Historial</div>,
    charts: <div>Gráficos</div>,
    settings: <div>Configuración</div>,
  };

  return (
    <div className="app-container">
      <div className="phone-frame">
        {/* Barra simulada */}
        <div className="status-bar">
          <span>9:41</span>
          <span>FinanzApp</span>
          <span>100%</span>
        </div>

        {/* Contenido */}
        <div className="content">{screens[currentScreen]}</div>

        {/* Navegación inferior */}
        <div className="nav-bar">
          <button onClick={() => setCurrentScreen('dashboard')}> <Home /> Inicio </button>
          <button onClick={() => setCurrentScreen('history')}> <Calendar /> Historial </button>
          <button onClick={() => setCurrentScreen('add')} className="btn-float"> <Plus /> </button>
          <button onClick={() => setCurrentScreen('charts')}> <BarChart3 /> Gráficos </button>
          <button onClick={() => setCurrentScreen('settings')}> <Settings /> Config </button>
        </div>
      </div>
    </div>
  );
};

export default FinancialApp;

