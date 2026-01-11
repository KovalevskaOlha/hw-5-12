const ContactItem = ({ id, name, number, onDelete }) => (
  <li className="item">
    <span>
      {name}: {number}
    </span>
    <button className="delete-btn" onClick={() => onDelete(id)}>Delete</button>
  </li>
);

export default ContactItem;
