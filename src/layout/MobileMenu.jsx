import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';

export default function MobileMenu() {
  const [open, setOpen] = React.useState(false);
  const location = useLocation();
  React.useEffect(() => setOpen(false), [location.pathname]);
  return (
    <div className="relative">
      <Button className="px-3 py-2" onClick={() => setOpen((v) => !v)}>Menu</Button>
      {open && (
        <Card className="absolute right-0 mt-3 w-56 p-2">
          <div className="flex flex-col">
            {[
              ['/', 'Home'],
              ['/about', 'About'],
              ['/sermons', 'Sermons'],
              ['/ministries', 'Ministries'],
              ['/connect', 'Connect'],
            ].map(([to, label]) => (
              <Link key={to} to={to} className="px-3 py-2 rounded-lg hover:bg-slate-100">
                {label}
              </Link>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}