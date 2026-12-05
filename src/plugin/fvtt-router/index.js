import {
   KindRouter,
   Reflection,
   ReflectionKind }  from 'typedoc';

/**
 * Provides a basic kind router for the ambient declaration namespace `fvtt` preventing individual pages / reflections
 * resolving under the namespace in generated API docs.
 */
class FVTTRouter extends KindRouter
{
   static #isFVTTNamespace(reflection)
   {
      return reflection instanceof Reflection &&
       reflection.kindOf(ReflectionKind.Namespace) &&
        reflection.name === 'fvtt';
   }

   getPageKind(target)
   {
      return FVTTRouter.#isFVTTNamespace(target.parent) ? void 0 : super.getPageKind(target);
   }
}

export function load(app)
{
   app.renderer.defineRouter('fvtt-router', FVTTRouter);
}