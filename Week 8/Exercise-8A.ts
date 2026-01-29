
/**
 * A tree<T> is either a leaf (an empty tree) or a TreeNode 
 */
export type Tree<T> = Leaf | TreeNode<T>;

 
export type Leaf = null;
export type TreeNode<T> = [T, Tree<T>, Tree<T>];



/**
 * Get the value of a tree node.
 * @argument node the tree node.
 * @returns Returns the value in the node.
 */
function value<T>(tree : TreeNode<T>) : T {
	return tree[0];
}

/**
 * Get the left child of a tree node.
 * @argument node the tree node.
 * @returns Returns the left child of the node.
 */
function left_branch<T>(tree : TreeNode<T>) : Tree<T> {
	return tree[1];
}

/**
 * Get the right child of a tree node.
 * @argument node the tree node.
 * @returns Returns the right child of the node.
 */
function right_branch<T>(tree : TreeNode<T>) : Tree<T> {
	return tree[2];
}

/**
 * Constructs an inner node in a tree.
 * @argument value the value of the new node.
 * @argument left the left child of the new node.
 * @argument right the right child of the new node.
 * @returns Returns a new node with the given value and children.
 */
function make_tree<T>(value : T, left : Tree<T>, right : Tree<T>): Tree<T>{
	return [value, left, right];
}

/**
 * Constructs an empty tree.
 * @returns Returns the empty tree.
 */
function make_empty_tree() : null {
	return null;
}

/**
 * Check if a tree is empty.
 * @argument node the tree.
 * @returns Returns true iff the tree is empty (null).
 */
function is_empty_tree<T>(tree : Tree<T>): tree is null {
	return tree === null;
}

/**
 * Constructs a tree with a single internal node.
 * Convenience function.
 * @argument value the value of the node.
 * @returns Returns a new node with the given value.
 */
export function make_shrub<T>(value: T): Tree<T> {
	return make_tree(value,
                 	make_empty_tree(),
                 	make_empty_tree());
}

/**
 * Display a tree in a simple textual format
 * @argument tree the tree.
 */
export function display_tree<T>(tree: Tree<T>) {
        return display_tree_helper(tree, "", true);
}  
    /**
     * Display a tree in a simple textual format
     * @argument tree the tree.
     * @argument path string prefix showing the depth of the the current node.
     * @argument leftmost whether this is the leftmost branch.
     */

    function display_tree_helper<T>(tree: Tree<T>, path: string, leftmost: boolean) {
        if (tree === null) {
            return;
        } else {
            const v = value(tree);
            // print tree label, with indentation pre-fixed
            console.log(path + "├─ " + v);
        
            // print right node first, then left
            if (leftmost) {
                display_tree_helper(right_branch(tree), "   " + path, false);
                display_tree_helper(left_branch(tree), "   " + path, leftmost);
            } else {
		    	display_tree_helper(right_branch(tree), path + "|  ", false);
			    display_tree_helper(left_branch(tree), path + "|  ", leftmost);
            }
        }
    }


/**
 * Construct a new tree with given content.
 * The tree will be balanced.
 * @argument elements array of elements.
 * @returns Returns a new tree containing the given elements.
 */
function build_tree<T>(elements: Array<T> ) : Tree<T> {
	function build(from: number, to: number) : Tree<T> {
    	if (from > to) {
            return make_empty_tree();
        } else {
            const middle = Math.floor((from + to)/2);
            return make_tree(elements[middle],
                             build(from, middle - 1),
                             build(middle + 1, to));
        }            
	}
	return build(0, elements.length - 1);
}


function path_for_element<T>(tree: Tree<T>, element: T): string | null {
    function move(tree: Tree<T>, moves: string): string | null {
        if (is_empty_tree(tree)) {
            return null; 
        } else {
            return value(tree) === element 
                ? moves
                : value(tree) < element
                    ? move(right_branch(tree), moves + "R")
                    : move(left_branch(tree), moves + "L");
        }

    }
    return move(tree, ""); 
}



function char_at(s: string, i: number): string | undefined {
    return s[i];
}

function element_for_path<T>(tree: Tree<T>, path: string): T | null | undefined {
    function element<T>(tree: Tree<T>, index: number) : T | null | undefined {
        const character = char_at(path, index);
        if (is_empty_tree(tree)) {
            return character === undefined ? null : undefined;
        } else {
            return character === "L"
                    ? element(left_branch(tree), index + 1) 
                    : character === "R"
                        ? element(right_branch(tree), index + 1)
                        : value(tree); 
        }
    }
    return element(tree, 0);
}


function test_task<T>(tree: Tree<T>, element: T): boolean | undefined {
    const path = path_for_element(tree, element);
    return path !== null && path != undefined
           ? element_for_path(tree, path) === element
	       : undefined;
}

const elems1 = [5, 3, 1, 4, 7, 9];
const tree1 = build_tree(elems1);

console.log(path_for_element(tree1, 9)); // Should display: RR
console.log(path_for_element(tree1, 4)); // Should display: RL
console.log(path_for_element(tree1, 1)); // Should display:
console.log(path_for_element(tree1, 0)); // Should display: null

console.log(test_task(tree1, 4)); // for example, should print true