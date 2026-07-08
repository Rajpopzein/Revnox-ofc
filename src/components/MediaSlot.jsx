import Icon from './Icon';

export default function MediaSlot({ shape = 'rect', icon = 'camera', label }) {
  return (
    <div className={`media-slot${shape === 'circle' ? ' circle' : ''}`}>
      <Icon name={icon} size={40} />
      {label && <span className="label">{label}</span>}
    </div>
  );
}
