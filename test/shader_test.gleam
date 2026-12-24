import savoiardi/material

@external(javascript, "./shader_test.ffi.mjs", "compile")
fn compile(
  material: material.Material,
  vertex: String,
  fragment: String,
) -> #(String, String, String)

pub fn patches_change_the_shader_and_its_key_test() {
  let material =
    material.basic(material.basic_options())
    |> material.patch_shader(
      key: "first",
      vertex: fn(source) { source <> "1" },
      fragment: fn(source) { source <> "2" },
    )
  let assert #("first", "v1", "f2") = compile(material, "v", "f")

  let material =
    material.patch_shader(
      material,
      key: "second",
      vertex: fn(source) { source },
      fragment: fn(source) { source <> "3" },
    )
  let assert #("second", "v", "f3") = compile(material, "v", "f")
}
