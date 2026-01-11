import ContactItem from "../ContactItem/ContactItem";

const ContactList = ({ contacts, onDelete }) => (
  <ul className="list">
    {contacts.map((item) => (
      <ContactItem
        key={item.id}
        {...item}
        onDelete={onDelete}
      />
    ))}
  </ul>
);

export default ContactList;
