"use client";

import React, { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Editor, EditorContent, Extension, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Placeholder } from "@tiptap/extensions";
import {
    Heading2,
    List,
    ListIndentDecrease,
    ListIndentIncrease,
    ListOrdered,
    Maximize2,
    Minimize2,
    Pilcrow,
    Underline as UnderlineIcon,
} from "lucide-react";
import styles from "./MessageEditor.module.css";

const MAX_INDENT = 4;

const IndentExtension = Extension.create({
    name: "indent",
    addGlobalAttributes() {
        return [
            {
                types: ["paragraph", "heading"],
                attributes: {
                    indent: {
                        default: 0,
                        parseHTML: (element) => {
                            const attr = element.getAttribute("data-indent");
                            const parsed = attr ? Number.parseInt(attr, 10) : 0;
                            return Number.isFinite(parsed)
                                ? Math.max(0, Math.min(MAX_INDENT, parsed))
                                : 0;
                        },
                        renderHTML: (attributes) => {
                            const level = Number(attributes.indent) || 0;
                            if (level <= 0) return {};
                            return {
                                "data-indent": String(level),
                                style: `margin-inline-start: ${level * 2.4}rem`,
                            };
                        },
                    },
                },
            },
        ];
    },
});

function getBlockIndentBounds(editor: Editor): { min: number; max: number } {
    const { from, to } = editor.state.selection;
    let min = MAX_INDENT;
    let max = 0;
    let found = false;

    editor.state.doc.nodesBetween(from, to, (node) => {
        if (node.type.name === "paragraph" || node.type.name === "heading") {
            const level = Number(node.attrs.indent) || 0;
            min = Math.min(min, level);
            max = Math.max(max, level);
            found = true;
            return false;
        }
        return true;
    });

    return found ? { min, max } : { min: 0, max: 0 };
}

function applyBlockIndent(editor: Editor, delta: 1 | -1) {
    if (editor.isActive("bulletList") || editor.isActive("orderedList")) {
        if (delta > 0) {
            editor.chain().focus().sinkListItem("listItem").run();
        } else {
            editor.chain().focus().liftListItem("listItem").run();
        }
        return;
    }

    const { tr, selection, doc } = editor.state;
    let changed = false;

    doc.nodesBetween(selection.from, selection.to, (node, pos) => {
        if (node.type.name === "paragraph" || node.type.name === "heading") {
            const current = Number(node.attrs.indent) || 0;
            const next = Math.max(0, Math.min(MAX_INDENT, current + delta));
            if (next !== current) {
                tr.setNodeMarkup(pos, undefined, { ...node.attrs, indent: next });
                changed = true;
            }
            return false;
        }
        return true;
    });

    if (changed) {
        editor.view.dispatch(tr);
    }
    editor.commands.focus();
}

const BoldIcon = () => (
    <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" />
    </svg>
);

interface ToolbarState {
    isTitle: boolean;
    isParagraph: boolean;
    isBold: boolean;
    isUnderline: boolean;
    isBulletList: boolean;
    isOrderedList: boolean;
    canIndent: boolean;
    canOutdent: boolean;
}

interface EditorToolbarProps {
    editor: Editor | null;
    controlsId: string;
    dialogId: string;
    state: ToolbarState;
    isFullscreen: boolean;
    onToggleFullscreen: () => void;
}

function EditorToolbar({
    editor,
    controlsId,
    dialogId,
    state,
    isFullscreen,
    onToggleFullscreen,
}: EditorToolbarProps) {
    const toolbarRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const bar = toolbarRef.current;
        if (!bar || "focusGroup" in HTMLElement.prototype) return;

        const buttons = Array.from(bar.querySelectorAll<HTMLButtonElement>("button"));
        if (buttons.length === 0) return;

        buttons.forEach((btn, idx) => {
            btn.tabIndex = idx === 0 ? 0 : -1;
        });

        const handleFocusIn = (event: FocusEvent) => {
            const target = event.target as HTMLButtonElement | null;
            if (!target || !buttons.includes(target)) return;
            buttons.forEach((btn) => {
                btn.tabIndex = btn === target ? 0 : -1;
            });
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            const target = event.target as HTMLButtonElement | null;
            const index = target ? buttons.indexOf(target) : -1;
            if (index === -1) return;

            const rtl = getComputedStyle(bar).direction === "rtl";
            let nextIndex: number | null = null;

            if (event.key === "ArrowRight") {
                nextIndex = (index + (rtl ? -1 : 1) + buttons.length) % buttons.length;
            } else if (event.key === "ArrowLeft") {
                nextIndex = (index + (rtl ? 1 : -1) + buttons.length) % buttons.length;
            } else if (event.key === "Home") {
                nextIndex = 0;
            } else if (event.key === "End") {
                nextIndex = buttons.length - 1;
            }

            if (nextIndex !== null) {
                event.preventDefault();
                buttons[nextIndex].focus();
            }
        };

        bar.addEventListener("focusin", handleFocusIn);
        bar.addEventListener("keydown", handleKeyDown);

        return () => {
            bar.removeEventListener("focusin", handleFocusIn);
            bar.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return (
        <div
            ref={toolbarRef}
            role="toolbar"
            aria-label="Message formatting"
            aria-controls={controlsId}
            className={styles.toolbar}
            {...({ focusgroup: "toolbar wrap" } as Record<string, string>)}
        >
            <div role="group" aria-label="Block type" className={styles.group}>
                <button
                    type="button"
                    className={styles.toolBtn}
                    aria-pressed={state.isTitle}
                    aria-label="Title"
                    title="Title"
                    onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
                >
                    <Heading2 size={16} aria-hidden="true" />
                </button>
                <button
                    type="button"
                    className={styles.toolBtn}
                    aria-pressed={state.isParagraph}
                    aria-label="Paragraph"
                    title="Paragraph"
                    onClick={() => editor?.chain().focus().setParagraph().run()}
                >
                    <Pilcrow size={15} aria-hidden="true" />
                </button>
            </div>

            <span className={styles.separator} role="separator" aria-orientation="vertical" />

            <div role="group" aria-label="Text formatting" className={styles.group}>
                <button
                    type="button"
                    className={styles.toolBtn}
                    aria-pressed={state.isBold}
                    aria-label="Bold"
                    title="Bold (Ctrl+B)"
                    onClick={() => editor?.chain().focus().toggleBold().run()}
                >
                    <BoldIcon />
                </button>
                <button
                    type="button"
                    className={styles.toolBtn}
                    aria-pressed={state.isUnderline}
                    aria-label="Underline"
                    title="Underline (Ctrl+U)"
                    onClick={() => editor?.chain().focus().toggleUnderline().run()}
                >
                    <UnderlineIcon size={16} aria-hidden="true" />
                </button>
            </div>

            <span className={styles.separator} role="separator" aria-orientation="vertical" />

            <div role="group" aria-label="Lists" className={styles.group}>
                <button
                    type="button"
                    className={styles.toolBtn}
                    aria-pressed={state.isBulletList}
                    aria-label="Bullet list"
                    title="Bullet list"
                    onClick={() => editor?.chain().focus().toggleBulletList().run()}
                >
                    <List size={16} aria-hidden="true" />
                </button>
                <button
                    type="button"
                    className={styles.toolBtn}
                    aria-pressed={state.isOrderedList}
                    aria-label="Numbered list"
                    title="Numbered list"
                    onClick={() => editor?.chain().focus().toggleOrderedList().run()}
                >
                    <ListOrdered size={16} aria-hidden="true" />
                </button>
            </div>

            <span className={styles.separator} role="separator" aria-orientation="vertical" />

            <div role="group" aria-label="Text indentation" className={styles.group}>
                <button
                    type="button"
                    className={styles.toolBtn}
                    aria-label="Decrease indent"
                    title="Decrease indent"
                    aria-disabled={!state.canOutdent}
                    onClick={() => {
                        if (!editor || !state.canOutdent) return;
                        applyBlockIndent(editor, -1);
                    }}
                >
                    <ListIndentDecrease size={16} aria-hidden="true" />
                </button>
                <button
                    type="button"
                    className={styles.toolBtn}
                    aria-label="Increase indent"
                    title="Increase indent"
                    aria-disabled={!state.canIndent}
                    onClick={() => {
                        if (!editor || !state.canIndent) return;
                        applyBlockIndent(editor, 1);
                    }}
                >
                    <ListIndentIncrease size={16} aria-hidden="true" />
                </button>
            </div>

            <div className={styles.toolbarTrailing}>
                <span className={styles.separator} role="separator" aria-orientation="vertical" />
                <button
                    type="button"
                    className={styles.toolBtn}
                    aria-pressed={isFullscreen}
                    aria-controls={dialogId}
                    aria-label={isFullscreen ? "Exit full screen" : "Full screen"}
                    title={isFullscreen ? "Exit full screen (Esc)" : "Full screen"}
                    onClick={onToggleFullscreen}
                >
                    {isFullscreen ? (
                        <Minimize2 size={15} aria-hidden="true" />
                    ) : (
                        <Maximize2 size={15} aria-hidden="true" />
                    )}
                </button>
            </div>
        </div>
    );
}

export interface MessageEditorProps {
    id: string;
    labelId: string;
    value: string;
    placeholder?: string;
    required?: boolean;
    hasError?: boolean;
    describedBy?: string;
    onChange: (html: string, isEmpty: boolean) => void;
    onBlur?: () => void;
    editorRef?: React.MutableRefObject<Editor | null>;
}

const DEFAULT_TOOLBAR_STATE: ToolbarState = {
    isTitle: false,
    isParagraph: true,
    isBold: false,
    isUnderline: false,
    isBulletList: false,
    isOrderedList: false,
    canIndent: false,
    canOutdent: false,
};

function MessageEditorClient({
    id,
    labelId,
    value,
    placeholder = "Enter details about your project ideas",
    required = false,
    hasError = false,
    describedBy,
    onChange,
    onBlur,
    editorRef,
}: MessageEditorProps) {
    const dialogId = useId();
    const dialogTitleId = useId();
    const dialogRef = useRef<HTMLDialogElement>(null);
    const surfaceRef = useRef<HTMLDivElement>(null);
    const pressedOutsideRef = useRef(false);
    const [isFullscreen, setIsFullscreen] = useState(false);

    const editor = useEditor({
        immediatelyRender: true,
        extensions: [
            StarterKit.configure({
                heading: { levels: [2, 3] },
                blockquote: false,
                codeBlock: false,
                horizontalRule: false,
            }),
            IndentExtension,
            Placeholder.configure({
                placeholder,
            }),
        ],
        content: value || "",
        editorProps: {
            attributes: {
                id,
                role: "textbox",
                "aria-multiline": "true",
                "aria-labelledby": labelId,
                ...(required ? { "aria-required": "true" } : {}),
                ...(hasError ? { "aria-invalid": "true" } : {}),
                ...(describedBy ? { "aria-describedby": describedBy } : {}),
                class: styles.prosemirror,
            },
        },
        onUpdate: ({ editor: instance }) => {
            const textEmpty = instance.getText().trim().length === 0;
            onChange(textEmpty ? "" : instance.getHTML(), textEmpty);
        },
        onBlur: () => {
            onBlur?.();
        },
    });

    useEffect(() => {
        if (editorRef) {
            editorRef.current = editor;
        }
    }, [editor, editorRef]);

    useEffect(() => {
        if (!editor) return;
        const dom = editor.view.dom;
        if (hasError) {
            dom.setAttribute("aria-invalid", "true");
        } else {
            dom.removeAttribute("aria-invalid");
        }
        if (describedBy) {
            dom.setAttribute("aria-describedby", describedBy);
        } else {
            dom.removeAttribute("aria-describedby");
        }
    }, [editor, hasError, describedBy]);

    useEffect(() => {
        if (!editor) return;
        if (!value && !editor.isEmpty) {
            editor.commands.clearContent(false);
        }
    }, [editor, value]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isFullscreen) {
            if (!dialog.open) {
                dialog.showModal();
            }
            const raf = window.requestAnimationFrame(() => {
                editor?.commands.focus();
            });
            return () => window.cancelAnimationFrame(raf);
        } else if (dialog.open) {
            dialog.close();
        }
    }, [isFullscreen, editor]);

    const activeState = useEditorState({
        editor,
        selector: ({ editor: instance }) => {
            if (!instance) return DEFAULT_TOOLBAR_STATE;

            const inList = instance.isActive("bulletList") || instance.isActive("orderedList");
            const bounds = getBlockIndentBounds(instance);

            return {
                isTitle: instance.isActive("heading", { level: 2 }),
                isParagraph:
                    instance.isActive("paragraph") &&
                    !instance.isActive("bulletList") &&
                    !instance.isActive("orderedList"),
                isBold: instance.isActive("bold"),
                isUnderline: instance.isActive("underline"),
                isBulletList: instance.isActive("bulletList"),
                isOrderedList: instance.isActive("orderedList"),
                canIndent: inList
                    ? instance.can().sinkListItem("listItem")
                    : bounds.min < MAX_INDENT,
                canOutdent: inList
                    ? instance.can().liftListItem("listItem")
                    : bounds.max > 0,
            };
        },
    });

    const state: ToolbarState = activeState ?? DEFAULT_TOOLBAR_STATE;

    const enterFullscreen = () => setIsFullscreen(true);
    const exitFullscreen = () => {
        dialogRef.current?.close();
        setIsFullscreen(false);
    };

    const isOutsideSurface = (event: React.PointerEvent<HTMLDialogElement>) => {
        const surface = surfaceRef.current;
        if (!surface) return false;
        const rect = surface.getBoundingClientRect();
        return (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        );
    };

    return (
        <>
            <div className={styles.editorShell} data-invalid={hasError ? "true" : undefined}>
                <EditorToolbar
                    editor={editor}
                    controlsId={id}
                    dialogId={dialogId}
                    state={state}
                    isFullscreen={isFullscreen}
                    onToggleFullscreen={isFullscreen ? exitFullscreen : enterFullscreen}
                />
                {!isFullscreen ? (
                    <div className={styles.editorBody}>
                        <EditorContent editor={editor} />
                    </div>
                ) : (
                    <div className={styles.fullscreenActiveNotice}>
                        Editing in full screen mode
                    </div>
                )}
            </div>

            <dialog
                ref={dialogRef}
                id={dialogId}
                aria-labelledby={dialogTitleId}
                className={styles.fullscreenDialog}
                onClose={() => setIsFullscreen(false)}
                onPointerDown={(event) => {
                    pressedOutsideRef.current = isOutsideSurface(event);
                }}
                onPointerUp={(event) => {
                    if (pressedOutsideRef.current && isOutsideSurface(event)) {
                        exitFullscreen();
                    }
                    pressedOutsideRef.current = false;
                }}
            >
                <div ref={surfaceRef} className={styles.fullscreenSurface}>
                    <div className={styles.fullscreenHeader}>
                        <h1 id={dialogTitleId} className={styles.fullscreenTitle}>
                            Your message
                        </h1>
                        <button
                            type="button"
                            className={styles.doneButton}
                            onClick={exitFullscreen}
                        >
                            <Minimize2 size={14} aria-hidden="true" />
                            <span>Done</span>
                        </button>
                    </div>

                    {isFullscreen && (
                        <>
                            <EditorToolbar
                                editor={editor}
                                controlsId={id}
                                dialogId={dialogId}
                                state={state}
                                isFullscreen
                                onToggleFullscreen={exitFullscreen}
                            />
                            <div className={`${styles.editorBody} ${styles.fullscreenEditorBody}`}>
                                <EditorContent editor={editor} />
                            </div>
                        </>
                    )}
                </div>
            </dialog>
        </>
    );
}

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function MessageEditor(props: MessageEditorProps) {
    const isClient = useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);
    const placeholderDialogId = useId();

    if (isClient) {
        return <MessageEditorClient {...props} />;
    }

    return (
        <div className={styles.editorShell} data-invalid={props.hasError ? "true" : undefined}>
            <EditorToolbar
                editor={null}
                controlsId={props.id}
                dialogId={placeholderDialogId}
                state={DEFAULT_TOOLBAR_STATE}
                isFullscreen={false}
                onToggleFullscreen={() => {}}
            />
            <div className={styles.editorBody}>
                <div
                    id={props.id}
                    role="textbox"
                    aria-multiline="true"
                    aria-labelledby={props.labelId}
                    aria-required={props.required ? "true" : undefined}
                    aria-invalid={props.hasError ? "true" : undefined}
                    aria-describedby={props.describedBy}
                    className={styles.editorPlaceholderFallback}
                >
                    {props.placeholder ?? "Enter details about your project ideas"}
                </div>
            </div>
        </div>
    );
}
