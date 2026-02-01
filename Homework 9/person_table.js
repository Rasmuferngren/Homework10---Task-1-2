"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toHashtable = toHashtable;
exports.descendants = descendants;
// extend imports as needed
var list_1 = require("../lib/list");
var hashtables_1 = require("../lib/hashtables");
/* End of type declarations */
/**
 * Create a hash table of Person records based on given relations.
 * @precondition All ids appearing in relations are in the people list.
 * @param people peoples ids and names
 * @param relations parent-child relations
 * @return Returns a hash table with a Person record for each person from people
 *     that includes all relationships according relations.
 */
function toHashtable(people, relations) {
    var hashf = function (id) { return id; };
    var ht = (0, hashtables_1.ph_empty)((0, list_1.length)(people), hashf);
    function poeple_list_helper(people) {
        if ((0, list_1.is_null)(people)) {
            return;
        }
        else {
            var current_person = (0, list_1.head)(people);
            var current_id = (0, list_1.head)(current_person);
            var current_name = (0, list_1.tail)(current_person);
            var record_person = {
                id: current_id,
                name: current_name,
                parents: [],
                children: []
            };
            (0, hashtables_1.ph_insert)(ht, record_person.id, record_person);
            poeple_list_helper((0, list_1.tail)(people));
        }
    }
    function person_relations(relations) {
        if ((0, list_1.is_null)(relations)) {
        }
        else {
            var current_relation = (0, list_1.head)(relations);
            var parent_id = (0, list_1.head)(current_relation);
            var child_id = (0, list_1.tail)(current_relation);
            var parent_record = (0, hashtables_1.ph_lookup)(ht, parent_id);
            var child_record = (0, hashtables_1.ph_lookup)(ht, child_id);
            if (parent_record !== undefined && child_record !== undefined) {
                parent_record.children.push(child_id);
                child_record.parents.push(parent_id);
            }
            person_relations((0, list_1.tail)(relations));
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
function descendants(ht, id) {
    var parent_record = (0, hashtables_1.ph_lookup)(ht, id);
    if (parent_record === undefined)
        return undefined;
    var arr = [];
    var seen = new Set();
    var helper = function (currentid) {
        var person = (0, hashtables_1.ph_lookup)(ht, currentid);
        if (person === undefined)
            return;
        for (var i = 0; i < person.children.length; i++) {
            var child_id = person.children[i];
            if (child_id === undefined || seen.has(child_id))
                continue;
            seen.add(child_id);
            arr.push(child_id);
            helper(child_id);
        }
    };
    helper(id);
    return arr;
}
