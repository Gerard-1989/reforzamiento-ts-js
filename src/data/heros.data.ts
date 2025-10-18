export interface Hero {
    id: number;
    name: string;
    owner: Owner; // ahora solo acepta los valores del enum Owner (DC o Marvel)
}

// type Owner = 'DC' | 'Marvel';


// - "enum Owner" limita los valores posibles del dueño.
export enum Owner {
    DC = 'DC', // ya no vale 0 // ahora es un string 'DC'
    Marvel = 'Marvel', // 1 // ahora es un string 'Marvel'
}

// heroes será una constante que guarda una lista de héroes, y cada héroe debe tener id, name y owner según la interfaz Hero
export const heroes: Hero[] = [
    {
        id: 1,
        name: "Batman",
        owner: Owner.DC, // solo se puede usar Owner.DC o Owner.Marvel
    },
    {
        id: 2,
        name: "Spiderman",
        owner: Owner.Marvel,
    },
    {
        id: 3,
        name: "Superman",
        owner: Owner.DC,
    },
    {
        id: 4,
        name: "Flash",
        owner: Owner.DC,
    },
    {
        id: 5,
        name: "Wolverine",
        owner: Owner.Marvel,
    },
];

