namespace student.db;

entity Student {
  key ID: Integer;
  firstName: String(100) @Common.Label: 'First Name';
  lastName: String(100) @Common.Label: 'Last Name';
  age: Integer @Common.Label: 'Age';
  Email: String(100) @Common.Label: 'Email';
  mobile: String(15) @Common.Label: 'Mobile';
  semester: Integer @Common.Label: 'Semester';
}