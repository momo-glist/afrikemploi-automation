import * as XLSX from 'xlsx';

const employees = [
  { Nom: 'Aliou Traoré', Matricule: '001', Zone: 'Bamako' },
  { Nom: 'Fatoumata Diakité', Matricule: '002', Zone: 'Koulikoro' },
  { Nom: 'Moussa Keita', Matricule: '003', Zone: 'Sikasso' },
];

// Créer une nouvelle feuille
const worksheet = XLSX.utils.json_to_sheet(employees);

// Créer un nouveau classeur
const workbook = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(workbook, worksheet, 'Employés');

// Sauvegarder le fichier Excel
XLSX.writeFile(workbook, 'employes.xlsx');

console.log('✅ Fichier employes.xlsx créé !');
