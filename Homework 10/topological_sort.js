"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.topological_sort = topological_sort;
exports.is_topological_sort = is_topological_sort;
var queue_array_1 = require("../lib/queue_array");
// Build an array based on a function computing the item at each index
function build_array(size, content) {
    var result = Array(size);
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
function topological_sort(_a) {
    var adj = _a.adj, size = _a.size;
    var pending = (0, queue_array_1.empty)();
    var result = (0, queue_array_1.empty)();
    var in_degree = build_array(size, function () { return 0; });
    for (var i = 0; i < size; i++) { // an array that stores degree for each node
        var typefix = adj[i] || [];
        for (var u = 0; u < typefix.length; u++) {
            var edge = typefix[u];
            if (edge === null)
                continue;
            var v = typeof edge === "number" ? edge : edge[0];
            in_degree[v] += 1;
        }
    }
    var step345 = function () {
        for (var i = 0; i < in_degree.length; i++) { // Mabye dont need, enqueue all degree === 0
            if (in_degree[i] === 0) {
                (0, queue_array_1.enqueue)(i, pending);
            }
        }
        while (!(0, queue_array_1.is_empty)(pending)) {
            var temp = (0, queue_array_1.head)(pending);
            (0, queue_array_1.enqueue)(temp, result);
            (0, queue_array_1.dequeue)(pending);
            var neighbors = adj[temp] || [];
            for (var i = 0; i < neighbors.length; i++) {
                var next_node = neighbors[i];
                if (next_node === null)
                    continue;
                var v = typeof next_node === "number" ? next_node : next_node[0];
                in_degree[v] -= 1;
                if (in_degree[v] === 0) {
                    (0, queue_array_1.enqueue)(v, pending);
                }
            }
        }
    };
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
function is_topological_sort(_a, tsort) {
    var adj = _a.adj, size = _a.size;
    var temp_tsort = tsort;
    var order = [];
    while (!(0, queue_array_1.is_empty)(temp_tsort)) { // make tsort in to an array
        var head = (0, queue_array_1.head)(temp_tsort);
        (0, queue_array_1.dequeue)(temp_tsort);
        order.push(head);
    }
    // Check if length is same as size, if false then not correct tsort
    if (order.length !== size)
        return false;
    var pos = build_array(size, function () { return -1; });
    for (var i = 0; i < size; i++) {
        var node = order[i];
        // check if node is 
        if (node < 0 || node >= size)
            return false;
        if (pos[node] !== -1)
            return false;
        pos[node] = i;
    }
    for (var i = 0; i < size; i++) {
        var typefix = adj[i] || [];
        for (var u = 0; u < typefix.length; u++) {
            var edge = typefix[u];
            if (edge === null)
                continue;
            var v = typeof edge === "number" ? edge : edge[0];
            if (pos[i] >= pos[v])
                return false;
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
