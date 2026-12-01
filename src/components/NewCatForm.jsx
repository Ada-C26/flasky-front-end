import { useId, useState } from 'react';
import PropTypes from 'prop-types';

const NewCatForm = ({ onNewCat }) => {
  const localId = useId();
  const [name, setName] = useState('');

  const handleNameChange = (event) => {
    setName(event.target.value);
  };

  const handleSubmit = event => {
    event.preventDefault();
    
    const newCatData = {
      name,
      color: 'gray',
      personality: 'cat',
    };
    onNewCat(newCatData);
    
    setName('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor={`name${localId}`}>Cat Name: </label>
      <input type="text" id={`name${localId}`} name="name" value={name}
        onChange={handleNameChange} />
      <div>
        <input type="submit" value="Add a cat" />
      </div>
    </form>
  );
};

NewCatForm.propTypes = {
  onNewCat: PropTypes.func.isRequired,
};

export default NewCatForm;