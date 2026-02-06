import { lg_shortest_path } from "./shortest_path";
import { lg_from_edges } from "../lib/graphs";
import {
  pair,
  head as lhead,
  tail as ltail,
  is_null,
  type List,
  type Pair,
} from "../lib/list";
import type { EdgeList } from "../lib/graphs";

function list_to_array(xs: List<number>): number[] {
    const out: number[] = [];
    let cur = xs; 
    while (!is_null(cur)) {
        out.push(lhead(cur))
        cur = ltail(cur);
    }
    return out;
}

function edges_from_array(edges: Array<[number, number]>): EdgeList {
    let el: EdgeList = null;
    for(let i = edges.length - 1; i >= 0; i--) {
        const [u, v] = edges[i]; 
        const e: Pair<number, number> = pair(u, v);
        el = pair(e, el);
    } 
    return el; 
}
describe('lg_shortest_path - 5 tests', () => {
    test('start is end - returns [start]', () => {
        const g = lg_from_edges(3, edges_from_array([[0, 1], [1, 2]]));
        const path = lg_shortest_path(g, 1, 1);
        expect(list_to_array(path)).toEqual([1]);
    });
    test('short path in line graph', () => {
        const g = lg_from_edges(4, edges_from_array([[0,1],[1,2],[2,3]]));
        const path = lg_shortest_path(g, 0, 3);
        expect(list_to_array(path)).toEqual([0,1,2,3]);
    });
    test('two shortest paths, either is fine', () => {
        const g = lg_from_edges(4, edges_from_array([[0,1],[0,2],[1,3],[2,3]]));
        const path = lg_shortest_path(g, 0, 3);

        const arr = list_to_array(path);

        const ok1 = arr.length === 3 && arr[0] === 0 && arr[1] === 1 && arr[2] === 3;
        const ok2 = arr.length === 3 && arr[0] === 0 && arr[1] === 2 && arr[2] === 3;
        expect(ok1 || ok2).toBe(true);
    });
    test('unreachable end - return empty list (null)', () => {
        const g = lg_from_edges(4, edges_from_array([[0, 1],[2,3]]));
        const path = lg_shortest_path(g, 0, 3);
        expect(path).toBeNull();
    });
    test('graph with cycle - should still return shortest path', () => {
        const g = lg_from_edges(4, edges_from_array([[0, 1], [1, 2], [2, 0], [2, 3]]));
        const path = lg_shortest_path(g, 0, 3);
        expect(list_to_array(path)).toEqual([0, 1, 2, 3]);
    });
    
}) 