import { Github, Linkedin, Mail, Calendar, ArrowRight, Sparkles, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import DatePicker, { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { fr } from 'date-fns/locale/fr';
import { PROFILE_IMAGE } from '../utils/images';
import { CONTACT, SOCIAL_LINKS } from '../utils/constants';
