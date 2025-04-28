'use client';

import Modal from '@/globalComponents/Modal';
import { useState, useEffect } from 'react';

const FirstVisitModal = () => {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const hasVisited = localStorage.getItem('hasVisited');
    if (!hasVisited) {
      setShowModal(true);
      localStorage.setItem('hasVisited', 'true');
    }
  }, []);

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return showModal ? <Modal onClose={handleCloseModal} /> : null;
};

export default FirstVisitModal;