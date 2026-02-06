// extend imports as needed
import { Pair, List, head, tail, pair, is_null, length } from '../lib/list';
import { ph_delete, ph_empty, ph_insert, ph_lookup, ProbingHashtable } from '../lib/hashtables';

/* DO NOT MODIFY these type declarations */
export type People = List<Pair<number, string>>;
export type Relations = List<Pair<number, number>>;
export type Person = {
    id: number, // the identifier as described above
    name: string,
    parents: Array<number>,
    children: Array<number>
};
export type PersonTable = ProbingHashtable<number, Person>;
/* End of type declarations */


/**
 * Create a hash table of Person records based on given relations.
 * @precondition All ids appearing in relations are in the people list.
 * @param people peoples ids and names
 * @param relations parent-child relations
 * @return Returns a hash table with a Person record for each person from people
 *     that includes all relationships according relations.
 */
export function toHashtable(people: People, relations: Relations): PersonTable { 
    const hashf = (id: number): number => id;

    const ht: PersonTable = ph_empty(length(people), hashf);

    function poeple_list_helper(people: People): void {

        if (is_null(people)) {
            return undefined;
        } else {
            const current_person = head(people);
            const current_id = head(current_person);
            const current_name = tail(current_person);

            const record_person = {
                id: current_id,
                name: current_name,
                parents: [],
                children: []
            }
            ph_insert(ht, record_person.id, record_person);
            poeple_list_helper(tail(people));
        }
    }

    function person_relations(relations: Relations): void {
        if (is_null(relations)) {
            return undefined;
        } else {
            const current_relation = head(relations)
            const parent_id = head(current_relation)
            const child_id = tail(current_relation)

            const parent_record: Person | undefined = ph_lookup(ht, parent_id);
            const child_record = ph_lookup(ht, child_id);            

            if (parent_record !== undefined && child_record !== undefined) {
                parent_record.children.push(child_id);
                child_record.parents.push(parent_id);
            }

            person_relations(tail(relations));
        }

    }
    poeple_list_helper(people);
    person_relations(relations);

    return ht;
}





/**
 * Computes the descendants of a person.
 * @param ht Relationships of people
 * @param id Identification number of the person to compute the descendants for
 * @returns Returns all the descendants of the person with ID id, according to
 *     the relationships in ht, or undefined if the person with ID is is not
 *     found in ht.
 */
export function descendants(ht: PersonTable, id: number): Array<number> | undefined {  

    const parent_record = ph_lookup(ht, id);

    if(parent_record === undefined) return undefined; 

    const arr: Array<number> = [];

    const seen = new Set<number>();

    const helper = (currentid: number): void => {
        const person = ph_lookup(ht, currentid);
        if (person === undefined) return;

        for (let i = 0; i < person.children.length; i++) {
            const child_id = person.children[i];
            if (child_id === undefined || seen.has(child_id)) continue;
            seen.add(child_id);
            arr.push(child_id);
            helper(child_id);
        }
    };
    helper(id);
    return arr; 
}
