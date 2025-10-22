import React from "react";
import { Link, NavLink } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import "./Header.css"; // <-- we'll add custom color styles here

function Header() {
  return (
    <Navbar expand="lg" sticky="top" className="coffee-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand-text">
          ☕ Kapehan ni Eggy
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="nav" />
        <Navbar.Collapse id="nav">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/" className="nav-link-custom">
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/menu" className="nav-link-custom">
              Menu
            </Nav.Link>
            <Nav.Link as={NavLink} to="/order" className="nav-link-custom">
              Order
            </Nav.Link>
            <Nav.Link as={NavLink} to="/reservation" className="nav-link-custom">
              Reservation
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contact" className="nav-link-custom">
              Contact
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about" className="nav-link-custom">
              About
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
