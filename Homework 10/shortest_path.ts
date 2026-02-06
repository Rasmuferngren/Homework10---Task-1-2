import {
    for_each, filter, pair, head as lhead, tail as ltail,
    reverse,
    is_null

} from '../lib/list';

import type {List} from '../lib/list'

import {
    type Queue, empty, is_empty, enqueue, dequeue, head as qhead
} from '../lib/queue_array';
import {
    ListGraph
} from "../lib/graphs";

// Build an array based on a function computing the item at each index
function build_array<T>(size: number, content: (i: number) => T): Array<T> {
    const result = Array<T>(size);
    for (var i = 0; i < size; i = i + 1) {
        result[i] = content(i);
    }
    return result;
}

/**
 * Node colours for traversal algorithms
 * @constant white an unvisited node
 * @constant grey a visited but not finished node
 * @constant black a finished node
 */
const white = 1;
const grey = 2;
const black = 3;

/**
 * Computes a shortest path between two nodes in a ListGraph.
 * Returns one of possibly several paths.
 * @param lg the list graph
 * @param initial the id of the starting node
 * @param end the id of the end node
 * @returns A list with the nodes on one shortest path from initial to end,
 *          with initial and end included. If no such path exists, returns
 *          the empty list.
 */
export function lg_shortest_path({adj, size}: ListGraph,
                                 initial: number, end: number): List<number> {

    // YOUR TASK: modify the original BFS code below. 
    // Do NOT modify the function signature.
                        
    const result  = empty<number>();  // nodes in the order they are being visited
    const pending = empty<number>();  // grey nodes to be processed
    const colour  = build_array(size, _ => white);

    const parent = build_array<number | undefined>(size, _ => undefined);


    // visit a white node
    function bfs_visit(current: number, from: number | undefined): void {
        colour[current] = grey;
        enqueue(current, result);
        enqueue(current, pending);
        parent[current] = from;
    }

    // paint initial node grey (all others are initialized to white)
    bfs_visit(initial, undefined);

   

    while (!is_empty(pending)) {
        // dequeue the head node of the grey queue
        const current = qhead(pending);
        dequeue(pending);

        // Paint all white nodes adjacent to current node grey and enqueue them.
        const adjacent_white_nodes = filter(node => colour[node] === white,
                                            adj[current]);

        for_each((node: number) => bfs_visit(node, current), adjacent_white_nodes); 
        // paint current node black; the node is now done.
        colour[current] = black;

    }   
    if (colour[end] === white) {
        return null;
    }

    let shortest_path: List<number> = null; 

    let reversed_path: List<number> = null;

    let v: number | undefined = end;

    while(v !== undefined) {
        reversed_path = pair(v, reversed_path);
        if (v === initial) {break;}
        v = parent[v];
    } 
    shortest_path = reversed_path;

    if(is_null(shortest_path) || lhead(shortest_path) !== initial) {
        return null;
    }
    return shortest_path;
}
