import { topological_sort, is_topological_sort } from "./topological_sort";
import { empty, enqueue, dequeue, head as qhead, is_empty } from "../lib/queue_array";
import { List, list, pair } from "../lib/list";


function adj_from_edges(size: number, edges: Array<[number, number]>): List<number>[] {
    const adj: List<number>[] = new Array(size);

    for (let i = 0; i < size; i++) {
        adj[i] = list<number>();
    }

    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        adj[u] = pair(v, adj[u]);
    }

    return adj;
}

function queue_to_array(q: any): number[] {
    const out: number[] = [];
    while (!is_empty(q)) {
        out.push(qhead(q));
        dequeue(q);
    }
    return out;
}

function array_to_queue(xs: number[]): any {
    const q = empty<number>();
    for (let i = 0; i < xs.length; i++) {
        enqueue(xs[i], q);
    }
    return q;
}

describe("topological_sort", () => {
    test("single node graph - return [0]", () => {
        const size = 1;
        const adj = adj_from_edges(size, []);
        const ts = topological_sort({ adj, size });
        expect(queue_to_array(ts)).toEqual([0]);
    });
    test("line graph 0,1,2,3 - returns exact [0,1,2,3]", () => {
        const size = 4;
        const adj = adj_from_edges(size, [[0, 1],[1, 2],[2, 3]]);
        const ts = topological_sort({ adj, size });
        expect(queue_to_array(ts)).toEqual([0, 1, 2, 3]);
    });
    test("diamond DAG produces a valid topo ordering", () => {
        const size = 4;
        const adj = adj_from_edges(size, [[0, 1],[0, 2],[1, 3],[2, 3]]);

        const ts = topological_sort({ adj, size });
        const check = topological_sort({ adj, size });

        expect(is_topological_sort({ adj, size }, check)).toBe(true);
        expect(queue_to_array(ts).length).toBe(size);
    });
 
    test("disconnected graph includes isolated nodes", () => {
    
        const size = 4;
        const adj = adj_from_edges(size, [[0, 1]]);

        const ts = topological_sort({ adj, size });
        const arr = queue_to_array(ts);

        expect(arr.length).toBe(size);
        expect(new Set(arr)).toEqual(new Set([0, 1, 2, 3]));
    });

    test("multiple zero in-degree nodes are all included", () => {
    
        const size = 4;
        const adj = adj_from_edges(size, [[0, 3],[1, 3],[2, 3]]);

        const ts = topological_sort({ adj, size });
        const arr = queue_to_array(ts);

        expect(arr.length).toBe(size);
        expect(new Set(arr)).toEqual(new Set([0, 1, 2, 3]));
    });
});

describe("is_topological_sort (5 cases)", () => {
    test("IS1: valid ordering returns true", () => {
        const size = 3;
        const adj = adj_from_edges(size, [
        [0, 1],
        [1, 2],
        ]);

        const q = array_to_queue([0, 1, 2]);
        expect(is_topological_sort({ adj, size }, q)).toBe(true);
    });

    test("IS2: ordering violating edge returns false", () => {
        const size = 2;
        const adj = adj_from_edges(size, [[0, 1]]);

        const q = array_to_queue([1, 0]);
        expect(is_topological_sort({ adj, size }, q)).toBe(false);
    });

    test("IS3: duplicate node in ordering returns false", () => {
        const size = 3;
        const adj = adj_from_edges(size, [
        [0, 1],
        [1, 2],
        ]);

        const q = array_to_queue([0, 1, 1]);
        expect(is_topological_sort({ adj, size }, q)).toBe(false);
    });

    test("IS4: out-of-range node returns false", () => {
        const size = 3;
        const adj = adj_from_edges(size, []);

        const q = array_to_queue([0, 1, 3]);
        expect(is_topological_sort({ adj, size }, q)).toBe(false);
    });

    test("IS5: wrong length ordering returns false", () => {
        const size = 4;
        const adj = adj_from_edges(size, [
        [0, 1],
        [1, 2],
        [2, 3],
        ]);

        const q = array_to_queue([0, 1, 2]);
        expect(is_topological_sort({ adj, size }, q)).toBe(false);
    });
});