import React from 'react';
import { MapPin, Users, Clock, Calendar, Edit, Trash2 } from 'lucide-react';
import { Space } from '../../types';
import { useAuth } from '../../context/AuthContext';

interface SpaceCardProps {
  space: Space;
  onReserve?: (spaceId: string) => void;
  onEdit?: (space: Space) => void;
  onDelete?: (spaceId: string) => void;
}

const SpaceCard: React.FC<SpaceCardProps> = ({ space, onReserve, onEdit, onDelete }) => {
  const { user } = useAuth();

  const getTypeColor = (type: string) => {
    const colors = {
      deportivo: 'bg-blue-100 text-blue-800',
      social: 'bg-green-100 text-green-800',
      cultural: 'bg-purple-100 text-purple-800',
      bbq: 'bg-orange-100 text-orange-800',
      auditorio: 'bg-indigo-100 text-indigo-800',
      salon: 'bg-pink-100 text-pink-800',
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getTypeName = (type: string) => {
    const names = {
      deportivo: 'Deportivo',
      social: 'Social',
      cultural: 'Cultural',
      bbq: 'BBQ',
      auditorio: 'Auditorio',
      salon: 'Salón',
    };
    return names[type as keyof typeof names] || type;
  };

  return (
    <div className="card-hover transition-all duration-200 hover:scale-[1.02]">
      {space.imageUrl && (
        <div className="h-48 overflow-hidden bg-neutral-100">
          <img
            src={space.imageUrl}
            alt={space.name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          />
        </div>
      )}

      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-neutral-900 mb-2">{space.name}</h3>
            <span className={`badge ${getTypeColor(space.type)}`}>
              {getTypeName(space.type)}
            </span>
          </div>
          
          {user?.role === 'admin' && (
            <div className="flex gap-2">
              {onEdit && (
                <button
                  onClick={() => onEdit(space)}
                  className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all"
                  title="Editar espacio"
                  aria-label="Editar espacio"
                >
                  <Edit className="h-4 w-4" />
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => onDelete(space.id)}
                  className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all"
                  title="Eliminar espacio"
                  aria-label="Eliminar espacio"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          )}
        </div>

        <p className="text-neutral-600 mb-4 line-clamp-2 leading-relaxed">{space.description}</p>

        <div className="space-y-3 mb-6">
          <div className="flex items-center text-sm text-neutral-600">
            <div className="p-1.5 bg-blue-50 rounded-md mr-3">
              <Users className="h-4 w-4 text-blue-600" />
            </div>
            <span><span className="font-medium">Capacidad:</span> {space.capacity} personas</span>
          </div>
          <div className="flex items-center text-sm text-neutral-600">
            <div className="p-1.5 bg-green-50 rounded-md mr-3">
              <Clock className="h-4 w-4 text-green-600" />
            </div>
            <span><span className="font-medium">Horario:</span> {space.operatingHours.start} - {space.operatingHours.end}</span>
          </div>
          <div className="flex items-center text-sm text-neutral-600">
            <div className="p-1.5 bg-neutral-50 rounded-md mr-3">
              <MapPin className="h-4 w-4 text-neutral-600" />
            </div>
            <span className={`badge ${
              space.isActive ? 'badge-success' : 'badge-error'
            }`}>
              {space.isActive ? 'Disponible' : 'No disponible'}
            </span>
          </div>
        </div>

        {space.rules && space.rules.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Reglas principales:</h4>
            <ul className="text-xs text-gray-600 space-y-1">
              {space.rules.slice(0, 2).map((rule, index) => (
                <li key={index} className="flex items-start">
                  <span className="inline-block w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                  <span>{rule}</span>
                </li>
              ))}
              {space.rules.length > 2 && (
                <li className="text-blue-600">+{space.rules.length - 2} más...</li>
              )}
            </ul>
          </div>
        )}

        {space.isActive && onReserve && (
          <button
            onClick={() => onReserve(space.id)}
            className="btn-primary w-full py-2.5 gap-2"
          >
            <Calendar className="h-4 w-4" />
            <span>Reservar ahora</span>
          </button>
        )}

        {!space.isActive && (
          <div className="w-full bg-neutral-100 text-neutral-500 py-2.5 px-4 rounded-lg text-center font-medium">
            Espacio no disponible
          </div>
        )}
      </div>
    </div>
  );
};

export default SpaceCard;