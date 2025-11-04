import styles from './Dropdown.module.css';

export default function Dropdown({ options, value, onChange }) {
  return (
    <select
      className={styles.dropdown}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
