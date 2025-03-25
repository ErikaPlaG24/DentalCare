import PropTypes from 'prop-types';

export const CustomerType = PropTypes.shape({
  _id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  email: PropTypes.string,
  phone: PropTypes.string,
  address: PropTypes.string,
  state: PropTypes.string,
  notes: PropTypes.string,
  created: PropTypes.string,
  updated: PropTypes.string,
});

export const ContactType = PropTypes.shape({
  _id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  position: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  phone: PropTypes.string.isRequired,
  customerId: PropTypes.string.isRequired,
  notes: PropTypes.string,
  created: PropTypes.string,
  updated: PropTypes.string,
});