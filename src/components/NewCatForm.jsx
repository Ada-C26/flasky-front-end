import { useId, useState } from 'react';
import PropTypes from 'prop-types';


const kDefaultFormState = {
  name: '',
  personality: '',
  color: ''
};

const NewCatForm = ({ onNewCat }) => {
  const localId = useId();
  const [formData, setFormData] = useState(kDefaultFormState);


  const handleChange = (event) => {
    const value = event.target.value;
    const name = event.target.name;

    setFormData(formData => {
      return {
        ...formData,
        [name]:value
      };
    });
  };

  const handleSubmit = event => {
    event.preventDefault();
    onNewCat(formData);
    setFormData(kDefaultFormState);
  };

  const makeControlledInput = (inputName) => {
    return (
      <input
        type="text"
        name={inputName}
        id={`${inputName}${localId}`}
        value={formData[inputName]}
        onChange={handleChange}
      />
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor={`name${localId}`}>Cat Name: </label>
        {makeControlledInput('name')}
      </div>
      <div>
        <label htmlFor={`personality${localId}`}>Personality: </label>
        {makeControlledInput('personality')}
      </div>
      <div>
        <label htmlFor={`color${localId}`}>Color: </label>
        {makeControlledInput('color')}
      </div>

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