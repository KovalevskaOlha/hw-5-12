import { Component } from "react";
import ContactForm from "./components/ContactForm/ContactForm";
import ContactList from "./components/ContactList/ContactList";
import SearchBox from "./components/SearchBox/SearchBox";
import "./index.css";

class App extends Component {
  state = {
    contacts: [
      { id: "id-1", name: "Rosie Simpson", number: "459-12-56" },
      { id: "id-2", name: "Hermione Kline", number: "443-89-12" },
      { id: "id-3", name: "Eden Clements", number: "645-17-79" },
      { id: "id-4", name: "Annie Copeland", number: "227-91-26" },
    ],
    filter: "",
  };

  componentDidMount() {
    const saved = localStorage.getItem("phonebookContacts");
    if (saved) {
      this.setState({ contacts: JSON.parse(saved) });
    }
  }

  componentDidUpdate(_, prevState) {
    if (prevState.contacts !== this.state.contacts) {
      localStorage.setItem(
        "phonebookContacts",
        JSON.stringify(this.state.contacts)
      );
    }
  }

  addContact = (contact) => {
    const exists = this.state.contacts.some(
      (item) => item.name.toLowerCase() === contact.name.toLowerCase()
    );

    if (exists) {
      alert(`${contact.name} is already in contacts`);
      return;
    }

    this.setState(({ contacts }) => ({
      contacts: [...contacts, contact],
    }));
  };

  deleteContact = (id) => {
    this.setState(({ contacts }) => ({
      contacts: contacts.filter((item) => item.id !== id),
    }));
  };

  changeFilter = (e) => {
    this.setState({ filter: e.target.value });
  };

  getFilteredContacts() {
    const query = this.state.filter.toLowerCase();
    return this.state.contacts.filter((item) =>
      item.name.toLowerCase().includes(query)
    );
  }

  render() {
    return (
      <div className="container">
        <h1>Phonebook</h1>

        <ContactForm onAdd={this.addContact} />

        <h2>Contacts</h2>

        <SearchBox
          value={this.state.filter}
          onChange={this.changeFilter}
        />

        <ContactList
          contacts={this.getFilteredContacts()}
          onDelete={this.deleteContact}
        />
      </div>
    );
  }
}

export default App;
