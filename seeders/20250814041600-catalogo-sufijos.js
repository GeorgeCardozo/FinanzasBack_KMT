module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('SufijoTelefonos', [
      { suf_codigo: '+57', suf_pais: 'Colombia', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+52', suf_pais: 'México', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+1', suf_pais: 'Estados Unidos', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+34', suf_pais: 'España', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+54', suf_pais: 'Argentina', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+55', suf_pais: 'Brasil', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+56', suf_pais: 'Chile', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+51', suf_pais: 'Perú', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+58', suf_pais: 'Venezuela', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+49', suf_pais: 'Alemania', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+44', suf_pais: 'Reino Unido', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+33', suf_pais: 'Francia', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+39', suf_pais: 'Italia', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+81', suf_pais: 'Japón', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+82', suf_pais: 'Corea del Sur', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+86', suf_pais: 'China', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+7', suf_pais: 'Rusia', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+91', suf_pais: 'India', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+61', suf_pais: 'Australia', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+64', suf_pais: 'Nueva Zelanda', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+20', suf_pais: 'Egipto', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+212', suf_pais: 'Marruecos', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+27', suf_pais: 'Sudáfrica', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+234', suf_pais: 'Nigeria', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+90', suf_pais: 'Turquía', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+62', suf_pais: 'Indonesia', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+63', suf_pais: 'Filipinas', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+66', suf_pais: 'Tailandia', createdAt: new Date(), updatedAt: new Date() },
      { suf_codigo: '+65', suf_pais: 'Singapur', createdAt: new Date(), updatedAt: new Date() }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('SufijoTelefonos', null, {});
  }
};
