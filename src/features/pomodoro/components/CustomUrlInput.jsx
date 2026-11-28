import { useState } from 'react';

/**
 * Input que permite al usuario ingresar una URL de YouTube personalizada.
 * Llama a onSubmit(url) al confirmar.
 *
 * @param {{ onSubmit: Function }} props
 */
export default function CustomUrlInput({ onSubmit }) {
  const [value, setValue] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed) {
      onSubmit(trimmed);
    }
  }

  return (
    <form className="custom-url-input" onSubmit={handleSubmit}>
      <input
        type="url"
        className="custom-url-input__field"
        placeholder="Pega una URL de YouTube..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit" className="btn btn-load">
        Cargar
      </button>
    </form>
  );
}
