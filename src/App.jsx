import React, { useState, useEffect } from 'react';
import {
  Home,
  Plus,
  BarChart3,
  Settings,
  ArrowUpCircle,
  ArrowDownCircle,
  Calendar,
} from 'lucide-react';
import './App.css';

const FinancialApp = () => {
  const [currentScreen, setCurrentScreen] = useState('dashboard');
  const [selectedType, setSelectedType] = useState('ingreso');
  const [movements, setMovements] = useState(() => {
    // cargar desde localStorage
    const saved = localStorage.getItem('movements');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('movements', JSON.stringify(movements));
  }, [movements]);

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

  const formatMoney = amount =>
    new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(amount);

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
      <div className="card gradient-blue text-center">
        <h2 className="subtitle">Saldo Actual</h2>
        <MoneyDisplay amount={balance} size="large" />
        <p className="muted">Septiembre 2025</p>
      </div>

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

      <div className="grid-2">
        <button onClick={() => { setCurrentScreen('add'); setSelectedType('ingreso'); }} className="btn btn-green">
          <Plus className="icon" /> Agregar Ingreso
        </button>
        <button onClick={() => { setCurrentScreen('add'); setSelectedType('egreso'); }} className="btn btn-red">
          <Plus className="icon" /> Agregar Gasto
        </button>
      </div>

      <div className="card white">
        <div className="card-header">Últimos Movimientos</div>
        <div>
          {movements.slice(-4).reverse().map(m => (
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

  const AddScreen = () => {
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState(categories[selectedType][0]);

    const handleAdd = () => {
      if (!description || !amount) return alert('Completa todos los campos');

      const newMov = {
        id: Date.now(),
        type: selectedType,
        amount: parseInt(amount),
        description,
        category,
        date: new Date().toISOString().split('T')[0],
      };
      setMovements([...movements, newMov]);
      setCurrentScreen('dashboard');
    };

    return (
      <div className="screen">
        <h2>Agregar {selectedType === 'ingreso' ? 'Ingreso' : 'Gasto'}</h2>
        <input
          type="text"
          placeholder="Descripción"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          placeholder="Monto"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories[selectedType].map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button className="btn btn-green" onClick={handleAdd}>Guardar</button>
      </div>
    );
  };

  const HistoryScreen = () => (
    <div className="screen">
      <h2>Historial</h2>
      {movements.length === 0 && <p>No hay movimientos</p>}
      {movements.map(m => (
        <div key={m.id} className="list-item">
          <div>
            <p className="text-dark">{m.description}</p>
            <p className="muted small">{m.category} • {m.date}</p>
          </div>
          <MoneyDisplay amount={m.amount} type={m.type} />
        </div>
      ))}
    </div>
  );

  const screens = {
    dashboard: <DashboardScreen />,
    add: <AddScreen />,
    history: <HistoryScreen />,
    charts: <div>Gráficos (pendiente)</div>,
    settings: <div>Configuración</div>,
  };

  return (
    <div className="app-container">
      <div className="phone-frame">
        <div className="status-bar">
          <span>9:41</span>
          <span>FinanzApp</span>
          <span>100%</span>
        </div>

        <div className="content">{screens[currentScreen]}</div>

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
