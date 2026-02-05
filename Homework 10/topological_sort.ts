// extend as needed
import {
    for_each,
    is_null
} from '../lib/list';
import {
    type Queue, empty, is_empty, enqueue, dequeue, head as qhead
} from '../lib/queue_array';
import {
    type ListGraph
} from '../lib/graphs';

// Build an array based on a function computing the item at each index
function build_array<T>(size: number, content: (i: number) => T): Array<T> {
    const result = Array<T>(size);
    for (var i = 0; i < size; i = i + 1) {
        result[i] = content(i);
    }
    return result;
}

/**
 * Topological sort of a graph.
 * @param adj a directed acyclic graph
 * @returns Returns one valid topological sort of the input graph.
 */
export function topological_sort({adj, size}: ListGraph): Queue<number> {
    let pending = empty<number>();
    let result = empty<number>();  

    const in_degree = build_array(size, () => 0) as number[];

    for (let i = 0; i < size; i++){ // an array that stores degree for each node
        const typefix = adj[i] || [];
        for (let u = 0; u < typefix.length; u++) {
            const edge = typefix[u];
            if (edge === null) continue;

            const v = typeof edge === "number" ? edge : edge[0];
            in_degree[v] += 1;
        }  
    }

    const step345 = (): void => {    
        for (let i = 0; i < in_degree.length; i++) { // Mabye dont need, enqueue all degree === 0
            if (in_degree[i] === 0) {
                enqueue(i, pending);
        }
    }
        
        while(!is_empty(pending)) {

            const temp = qhead(pending);
            enqueue(temp, result); 
            dequeue(pending); 

            const neighbors = adj[temp] || [];
            for(let i = 0; i < neighbors.length; i++) {
                const next_node = neighbors[i];
                if (next_node === null) continue;

                const v = typeof next_node === "number" ? next_node : next_node[0];

                in_degree[v] -= 1; 

                if (in_degree[v] === 0) {
                   enqueue(v, pending); 
                }
            }
            
        }

    }

    step345();
    return result;
}


/**
 * Check whether a topological sort of a graph is valid.
 * @param adj a directed acyclic graph
 * @param tsort topological ordering to check
 * @returns Returns true if tsort is a valid topological ordering of the
 *     nodes in the input graph, false otherwise.
 */
export function is_topological_sort({adj, size}: ListGraph,
                                    tsort: Queue<number>): boolean {
                    
        const temp_tsort = tsort; 

        const order: number[] = []; 
        
        while (!is_empty(temp_tsort)){ // make tsort in to an array
            const head = qhead(temp_tsort);
            dequeue(temp_tsort);
            order.push(head);
        }
        // Check if length is same as size, if false then not correct tsort
        if (order.length !== size) return false;

        const pos = build_array(size, () => -1) as number[]; 

        for (let i = 0; i < size; i++) {
            const node = order[i];

            // check if node is 
            if (node < 0 || node >= size) return false;
            if (pos[node] !== -1) return false;

            pos[node] = i;
        }

        for (let i = 0; i < size; i++){ 
            const typefix = adj[i] || [];
            for (let u = 0; u < typefix.length; u++) {
                const edge = typefix[u];
                if (edge === null) continue;

                const v = typeof edge === "number" ? edge : edge[0];
            
                if (pos[i] >= pos[v]) return false
        }  
            return true;  
        }

 /**
 * Checks: 
 * 
 * No duplicates 
 * 
 * nodes are in range 0 => size - 1 
 * 
 * number of nodes === size
 * 
 * check every edge, pos[u] < pos[v]
 */
    return false; 
}
