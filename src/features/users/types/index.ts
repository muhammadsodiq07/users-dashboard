export interface Address {
  address: string
  city: string
  state: string
  stateCode: string
  postalCode: string
  country: string
  coordinates: {
    lat: number
    lng: number
  }
}

export interface Company {
  department: string
  name: string
  title: string
  address: Address
}

export interface Bank {
  cardExpire: string
  cardNumber: string
  cardType: string
  currency: string
  iban: string
}

export interface Hair {
  color: string
  type: string
}

export interface User {
  id: number
  firstName: string
  lastName: string
  maidenName: string
  age: number
  gender: 'male' | 'female'
  email: string
  phone: string
  username: string
  password: string
  birthDate: string
  image: string
  bloodGroup: string
  height: number
  weight: number
  eyeColor: string
  hair: Hair
  address: Address
  company: Company
  bank: Bank
  role: string
  university: string
}

export interface UsersResponse {
  users: User[]
  total: number
  skip: number
  limit: number
}

export interface UserFilters {
  q: string
  department: string
  gender: string
  ageMin: string
  ageMax: string
  page: number
  limit: number
}
