// Billetterie fermee : seul le renvoi des billets reste actif sur la page.
import { wireSimpleForm } from './simple-form.js';

wireSimpleForm('resend-form', 'resend', '/api/resend', "Si une commande existe pour cette adresse, les billets viennent d'être renvoyés.");
