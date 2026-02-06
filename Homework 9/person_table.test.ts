import {
    toHashtable, descendants,
    People,
    Relations,
    PersonTable,
    Person
} from './person_table'
import {
    pair, list
} from '../lib/list'
import { ph_lookup } from '../lib/hashtables';


describe('person_table toHashtable', () => {
    test('no id in hashtable (people argument is empty)', () => {
        const xs: People = list();
        const relations: Relations = list();
        
        const ht = toHashtable(xs, relations);

        expect(ph_lookup(ht, 1)).toBeUndefined();
        expect(ph_lookup(ht, 999)).toBeUndefined();  
    })

    test('no relation between two people', () => {
        const xs: People = list(pair(20050617, "Rasmus"), pair(20050328, "elliot"))
        const relations: Relations = list();

        const ht: PersonTable  = toHashtable(xs, relations);

        const person1 = ph_lookup(ht, 20050617);
        const person2 = ph_lookup(ht, 20050328);

        expect(person1).not.toBeUndefined();
        expect(person2).not.toBeUndefined();

    })

    test('relation between two people exsists', () => {
        const xs: People = list(pair(20050617, "Rasmus"), pair(20050328, "elliot"))
        const relations: Relations = list(pair(20050617, 20050328));

        const ht: PersonTable  = toHashtable(xs, relations);

        const current_parent = ph_lookup(ht, 20050617);
        const current_child = ph_lookup(ht, 20050328);

        if (current_parent !== undefined && current_child !== undefined) {
            expect(current_parent.children).toEqual([20050328]);
            expect(current_child.parents).toEqual([20050617]);

            expect(current_parent.parents).toEqual([]);
            expect(current_child.children).toEqual([]);
        }
    })

    test('a person is a child and parent', () => {
        const xs: People = list(pair(20050617, "Rasmus"), pair(20050328, "Elliot"), pair(20050802, "Fabbe"));
        const relations: Relations = list(pair(20050617, 20050328), pair(20050328, 20050802));

        const ht: PersonTable = toHashtable(xs, relations);

        const grandpa = ph_lookup(ht, 20050617);
        const father = ph_lookup(ht, 20050328);
        const son = ph_lookup(ht, 20050802);
        
        if (grandpa !== undefined && father !== undefined && son !== undefined) {
            expect(grandpa.children).toEqual([20050328]);
            expect(father.children).toEqual([20050802]);
            expect(son.parents).toEqual([20050328]);
            expect(father.parents).toEqual([20050617]);

            expect(grandpa.parents).toEqual([]);
            expect(son.children).toEqual([]);

        }
        
        
    })

    test('Id in relation does not match id in people', () => {
        const xs: People = list(pair(20050617, "Rasmus"), pair(20050328, "Elliot"), pair(20050802, "Fabbe"));
        const relations: Relations = list(pair(20050617, 1), pair(1, 20050802));

        const ht: PersonTable = toHashtable(xs, relations); 

        const Rasmus = ph_lookup(ht, 20050617);
        const Fabbe = ph_lookup(ht, 20050802);

        if (Rasmus !== undefined && Fabbe !== undefined) {
            expect(Rasmus.children).toEqual([]);
            expect(Fabbe.children).toEqual([]);
            expect(Rasmus.parents).toEqual([]);
            expect(Fabbe.parents).toEqual([]);
        }

    })

    test.skip('two people with the same name and id (out of scope)', () => {
        // Duplicate IDs are not handled by the specification.
        // Behavior is undefined because the hashtable uses id as a unique key.
    });
})


describe('person_table decendants', () => {
    test('id not in persontable', () => {
        const xs: People = list(pair(20050617, "Rasmus"))
        const relations: Relations = list();

        const elliot_id = 20050328

        const ht: PersonTable = toHashtable(xs, relations);

        expect(descendants(ht, elliot_id)).toBeUndefined();
    })
    test('person exsists but no children', () => {
        const xs: People = list(pair(20050617, "Rasmus"));
        const relations: Relations = list();

        const ht: PersonTable = toHashtable(xs, relations); 

        expect(descendants(ht, 20050617)).toEqual([]);
    })
    test('person has only children (no grandchildren)', () => {
        const xs: People = list(pair(20050617, "Rasmus"), pair(20050328, "elliot"))
        const relations: Relations = list(pair(20050617, 20050328));

        const elliot_id = 20050328;

        const ht: PersonTable = toHashtable(xs, relations);

        expect(descendants(ht, 20050617)).toEqual([elliot_id]);
    })
    test('person has grandchildren', () => {
        const xs: People = list(pair(20050617, "Rasmus"), pair(20050328, "Elliot"), pair(20050802, "Fabbe"));
        const relations: Relations = list(pair(20050617, 20050328), pair(20050328, 20050802));

        const elliot_id = 20050328;
        const fabbe_id = 20050802;

        const ht: PersonTable = toHashtable(xs, relations);

        expect(descendants(ht, 20050617)).toEqual([elliot_id, fabbe_id]);

        
    })
    // test('a child is its parents parent (cycle)', () => {
    //     const xs: People = list(pair(20050617, "Rasmus"), pair(20050328, "elliot"))
    //     const relations: Relations = list(pair(20050617, 20050328), pair(20050328, 20050617));

    //     const ht: PersonTable = toHashtable(xs, relations);

    //     const elliot_id = 20050328;
    //     const Rasmus_id = 20050617;
 
    //     expect(descendants(ht, Rasmus_id)).toEqual([elliot_id, Rasmus_id]);
    //     expect(descendants(ht, elliot_id)).toEqual([Rasmus_id, elliot_id]);

        
    // })
}) 