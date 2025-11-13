import PropTypes from 'prop-types';

MenuItem.propTypes = {
  name: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  description: PropTypes.string,
  isSpecial: PropTypes.bool,
};