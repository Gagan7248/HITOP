
import json
import re
import html
from pathlib import Path

import markdown


def folder_title(name, prefix):
    name = re.sub(rf"^{prefix}-\d+-", "", name)
    return name.replace("-", " ").title()


def get_slide_title(rendered_html, fallback):
    match = re.search(
        r"<h[1-6][^>]*>(.*?)</h[1-6]>",
        rendered_html,
        re.IGNORECASE | re.DOTALL
    )

    if not match:
        return fallback

    title = re.sub(r"<[^>]+>", "", match.group(1))
    return html.unescape(title).strip()


def on_post_build(config):
    docs_dir = Path(config["docs_dir"])
    site_dir = Path(config["site_dir"])

    content_root = docs_dir / "academy" / "ccna"
    manifest_dir = site_dir / "academy" / "ccna"
    slides_output = manifest_dir / "_academy_slides"

    manifest_dir.mkdir(parents=True, exist_ok=True)

    extensions = [
        "meta",
        "md_in_html",
        "pymdownx.snippets"
    ]

    chapters_data = []

    if content_root.exists():
        for chapter_dir in sorted(content_root.iterdir()):
            if not chapter_dir.is_dir():
                continue

            if not chapter_dir.name.startswith("chapter-"):
                continue

            chapter = {
                "id": chapter_dir.name,
                "title": folder_title(
                    chapter_dir.name,
                    "chapter"
                ),
                "topics": []
            }

            for topic_dir in sorted(chapter_dir.iterdir()):
                if not topic_dir.is_dir():
                    continue

                if not topic_dir.name.startswith("topic-"):
                    continue

                topic = {
                    "id": topic_dir.name,
                    "title": folder_title(
                        topic_dir.name,
                        "topic"
                    ),
                    "slides": []
                }

                for slide_file in sorted(
                    topic_dir.glob("slide-*.md")
                ):
                    source = slide_file.read_text(
                        encoding="utf-8"
                    )

                    md = markdown.Markdown(
                        extensions=extensions
                    )

                    rendered_html = md.convert(source)

                    output_folder = (
                        slides_output
                        / chapter_dir.name
                        / topic_dir.name
                    )

                    output_folder.mkdir(
                        parents=True,
                        exist_ok=True
                    )

                    output_file = (
                        output_folder
                        / (slide_file.stem + ".html")
                    )

                    output_file.write_text(
                        rendered_html,
                        encoding="utf-8"
                    )

                    relative_url = (
                        Path("_academy_slides")
                        / chapter_dir.name
                        / topic_dir.name
                        / (slide_file.stem + ".html")
                    ).as_posix()

                    topic["slides"].append({
                        "title": get_slide_title(
                            rendered_html,
                            slide_file.stem
                        ),
                        "url": relative_url
                    })

                if topic["slides"]:
                    chapter["topics"].append(topic)

            if chapter["topics"]:
                chapters_data.append(chapter)

    manifest = {
        "chapters": chapters_data
    }

    manifest_file = (
        manifest_dir / "academy-manifest.json"
    )

    manifest_file.write_text(
        json.dumps(
            manifest,
            ensure_ascii=False,
            indent=2
        ),
        encoding="utf-8"
    )

    print(
        f"Academy: Generated manifest with "
        f"{len(chapters_data)} chapters."
    )
